"use server";
import { Resend } from "resend";

const resend = new Resend(process.env.MAIL_RESEND_API);

type EmailPayloadType = {
  to: string;
  subject: string;
  text: string;
};
export const sendEmail = async (payload: EmailPayloadType) => {
  const { data, error } = await resend.emails.send({
    from: "Hinthar Property <no-reply@fullstackempire.com>",
    to: payload.to,
    subject: payload.subject,
    html: payload.text,
  });

  if (error) {
    console.log("Error sending email", error);
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "Email sent successfully",
    data,
  };
};
