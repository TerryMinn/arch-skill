"use server";
import { Resend } from "resend";

const resend = new Resend(process.env.MAIL_RESEND_API);

type EmailPayloadType = {
  to: string;
  subject: string;
  content: React.ReactElement;
};
export const sendEmail = async (payload: EmailPayloadType) => {
  const { data, error } = await resend.emails.send({
    from: "Hinthar Property <no-reply@fullstackempire.com>",
    to: payload.to,
    subject: payload.subject,
    react: payload.content,
  });

  if (error) {
    console.log("Error sending email", error);
    return {
      ok: false,
      message: error.message,
    };
  }

  return {
    ok: true,
    message: "Email sent successfully",
    data,
  };
};
