
import express from 'express';
// import User from '../models/user.model.js';
// import { verifyWebhook } from '@clerk/express/webhooks';
// const router = express.Router();

// router.post('/', async (req, res) => {
//     try {
//         const signingSecret = process.env.CLERK_WEBHOOK_SIGNING_SECRET;

//         if (!signingSecret) {
//             return res.status(503).json({
//                 message: 'Webhook signing secret is not provided'
//             });
//         }

//         // Convert Express request into a standard Request
//         const request = new Request('http://internal/webhooks/clerk', {
//             method: 'POST',
//             headers: new Headers(req.headers),
//             body: req.body
//         });

//         // Verify Clerk webhook signature
//         const evt = await verifyWebhook(request, {
//             signingSecret
//         });

//         console.log('Clerk event received:', evt.type);

//         // Handle user creation and updates
//         if (evt.type === 'user.created' || evt.type === 'user.updated') {
//             const u = evt.data;

//             const email =
//                 u.email_addresses?.find(
//                     (e) => e.id === u.primary_email_address_id
//                 )?.email_address ??
//                 u.email_addresses?.[0]?.email_address;

//             const fullName =
//                 [u.first_name, u.last_name]
//                     .filter(Boolean)
//                     .join(' ') ||
//                 u.username ||
//                 email?.split('@')[0];

//             await User.findOneAndUpdate(
//                 { clerkId: u.id },
//                 {
//                     clerkId: u.id,
//                     email,
//                     fullName,
//                     profilePic: u.image_url
//                 },
//                 {
//                     new: true,
//                     upsert: true,
//                     setDefaultsOnInsert: true
//                 }
//             );

//             console.log('User saved to MongoDB:', u.id);
//         }

//         // Handle user deletion
//         if (evt.type === 'user.deleted') {
//             if (evt.data.id) {
//                 await User.findOneAndDelete({
//                     clerkId: evt.data.id
//                 });
//             }

//             console.log('User deleted from MongoDB');
//         }

//         return res.status(200).json({ received: true });

//     } catch (error) {
//         console.error('Clerk webhook error:', error);

//         return res.status(400).json({
//             message: 'Webhook processing failed'
//         });
//     }
// });

// export default router;
router.post('/', (req, res) => {
    console.log("CLERK WEBHOOK ROUTE HIT");

    return res.status(200).json({
        success: true,
        message: "Webhook route working"
    });
});

export default router;