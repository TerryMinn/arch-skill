"use server";

import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

interface EmailPayload {
  to: string;
  subject: string;
  text: string;
  successMsg?: string;
}

export const sendEmail = async (payload: EmailPayload) => {
  const client = new SESClient({
    region: "us-east-1",
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID_MAIL as string,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY_MAIL as string,
    },
  });

  const params = {
    Source: process.env.HOST_VERIFY_EMAIL as string,
    Destination: {
      ToAddresses: [payload.to],
    },
    Message: {
      Subject: { Data: payload.subject },
      Body: {
        Html: { Data: payload.text },
      },
    },
  };

  try {
    const command = new SendEmailCommand(params);
    const res = await client.send(command);
    console.log(res);

    return {
      success: true,
      message: payload.successMsg || "Email Sent Successfully",
    };
  } catch (error) {
    console.log("Error sending email:", error);
    return {
      success: false,
      message: "Failed to send the email",
    };
  }
};
