
import express from 'express';
import User from '../models/user.model.js';
import { verifyWebhook } from '@clerk/express/webhooks';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const evt = await verifyWebhook(req);

        console.log('CLERK EVENT:', evt.type);

        if (evt.type === 'user.created' || evt.type === 'user.updated') {
            const u = evt.data;

            const email =
                u.email_addresses?.find(
                    e => e.id === u.primary_email_address_id
                )?.email_address ??
                u.email_addresses?.[0]?.email_address;

            const fullName =
                [u.first_name, u.last_name].filter(Boolean).join(' ') ||
                u.username ||
                email?.split('@')[0];

            const savedUser = await User.findOneAndUpdate(
                { clerkId: u.id },
                {
                    clerkId: u.id,
                    email,
                    fullName,
                    profilePic: u.image_url
                },
                {
                    new: true,
                    upsert: true,
                    runValidators: true
                }
            );

            console.log('USER SAVED:', savedUser);
        }

        if (evt.type === 'user.deleted') {
            await User.findOneAndDelete({
                clerkId: evt.data.id
            });

            console.log('USER DELETED:', evt.data.id);
        }

        return res.status(200).json({ received: true });

    } catch (error) {
        console.error('WEBHOOK ERROR:', error.message);
        console.error(error.stack);

        return res.status(400).json({
            message: 'Webhook processing failed'
        });
    }
});

export default router;
