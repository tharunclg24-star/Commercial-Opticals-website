import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder",
    key_secret: process.env.RAZORPAY_KEY_SECRET || "rzp_test_secret_placeholder",
});

export async function POST(req: Request) {
    try {
        const { amount, customerName } = await req.json();

        const options = {
            amount: amount * 100, // Razorpay amount in paise
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
            notes: {
                customer: customerName,
            },
        };

        const order = await razorpay.orders.create(options);

        return NextResponse.json(order);
    } catch (error) {
        console.error("Razorpay error:", error);
        return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
    }
}
