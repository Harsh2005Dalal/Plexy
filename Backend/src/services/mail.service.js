import nodemailer from "nodemailer";

console.log({
    user: !!process.env.GOOGLE_USER,
    clientId: !!process.env.GOOGLE_CLIENT_ID,
    clientSecret: !!process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: !!process.env.GOOGLE_REFRESH_TOKEN
});

const transporter = nodemailer.createTransport({
    service:"gmail",
    auth: {
        type: "OAuth2",
        user: process.env.GOOGLE_USER,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
        clientId: process.env.GOOGLE_CLIENT_ID
    }
});

transporter.verify()
    .then(()=>{console.log("Email transporter Ready")})
    .catch((err)=>{console.error("Email transporter could not be completed")})

export async function sendEmail({to, subject, html, text}){
    const mailOptions = {
        from: process.env.GOOGLE_USER,
        to,
        subject,
        html,
        text
    };

    const details = await transporter.sendMail(mailOptions);
    console.log("Email Sent: ", details);
    return "Email sent successfully to "+to;
}