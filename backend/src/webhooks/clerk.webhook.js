import express from 'express';
import User from '../models/user.model.js';
import { verifyWebhook } from '@clerk/express/webhooks';

const router = express.Router();

router.post('/', async (req, res) => {
    const signingSecret = process.env.CLERK_WEBHOOK_SIGNING_SECRET;

    if (!signingSecret) {
        return res.status(503).json({ message: 'Webhook signing secret is not provided' });
    }

    let evt;
    try {
        // Pass the Express req directly, no manual Request conversion
        evt = await verifyWebhook(req, { signingSecret });
    } catch (error) {
        console.error('Webhook verification failed:', error);
        return res.status(400).json({ message: 'Webhook verification failed' });
    }

    try {
        console.log('Clerk event received:', evt.type);

        if (evt.type === 'user.created' || evt.type === 'user.updated') {
            const u = evt.data;

            const email =
                u.email_addresses?.find(e => e.id === u.primary_email_address_id)?.email_address ??
                u.email_addresses?.[0]?.email_address;

            if (!email) {
                console.warn('No email for Clerk user:', u.id);
                return res.status(200).json({ received: true, skipped: true });
            }

            const fullName =
                [u.first_name, u.last_name].filter(Boolean).join(' ') ||
                u.username ||
                email.split('@')[0];

            const savedUser = await User.findOneAndUpdate(
                { clerkId: u.id },
                { clerkId: u.id, email, fullName, profilePic: u.image_url },
                { returnDocument: 'after', upsert: true, runValidators: true }
            );

            console.log('MongoDB result:', savedUser);
        }

        if (evt.type === 'user.deleted' && evt.data.id) {
            await User.findOneAndDelete({ clerkId: evt.data.id });
            console.log('User deleted from MongoDB');
        }

        return res.status(200).json({ received: true });
    } catch (error) {
        console.error('Clerk webhook error:', error);
        return res.status(500).json({ message: 'Webhook processing failed' });
    }
});

export default router;