import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface VerifyEmailProps {
  name?: string;
  verificationUrl?: string;
}

export default function VerificationTemplate({
  name = "there",
  verificationUrl = "https://hinthar-property.com/verify?token=example",
}: VerifyEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Verify your email address for Hinthar Property</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Heading style={logo}>Hinthar Property</Heading>
          </Section>

          <Section style={content}>
            <Heading style={h1}>Verify your email address</Heading>

            <Text style={text}>Hi {name},</Text>

            <Text style={text}>
              Welcome to Hinthar Property! We&apos;re excited to have you on
              board. To get started, please verify your email address by
              clicking the button below.
            </Text>

            <Section style={buttonContainer}>
              <Button style={button} href={verificationUrl}>
                Verify Email Address
              </Button>
            </Section>

            <Text style={text}>
              This link will expire in 24 hours. If you didn&apos;t create an
              account with Hinthar Property, you can safely ignore this email.
            </Text>

            <Text style={textSmall}>
              Or copy and paste this URL into your browser:
            </Text>
            <Link href={verificationUrl} style={link}>
              {verificationUrl}
            </Link>
          </Section>

          <Section style={footer}>
            <Text style={footerText}>
              © {new Date().getFullYear()} Hinthar Property. All rights
              reserved.
            </Text>
            <Text style={footerText}>
              If you have any questions, please contact our support team.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
  maxWidth: "600px",
};

const header = {
  padding: "32px 48px",
  borderBottom: "1px solid #e6ebf1",
};

const logo = {
  margin: "0",
  fontSize: "28px",
  fontWeight: "700",
  color: "#0f172a",
  letterSpacing: "-0.5px",
};

const content = {
  padding: "48px 48px 32px",
};

const h1 = {
  color: "#0f172a",
  fontSize: "24px",
  fontWeight: "600",
  lineHeight: "1.4",
  margin: "0 0 24px",
};

const text = {
  color: "#334155",
  fontSize: "16px",
  lineHeight: "1.6",
  margin: "0 0 16px",
};

const textSmall = {
  color: "#64748b",
  fontSize: "14px",
  lineHeight: "1.6",
  margin: "24px 0 8px",
};

const buttonContainer = {
  margin: "32px 0",
};

const button = {
  backgroundColor: "#0f172a",
  borderRadius: "8px",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: "600",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  padding: "14px 24px",
};

const link = {
  color: "#3b82f6",
  fontSize: "14px",
  textDecoration: "underline",
  wordBreak: "break-all" as const,
};

const footer = {
  padding: "0 48px",
  borderTop: "1px solid #e6ebf1",
  paddingTop: "32px",
};

const footerText = {
  color: "#64748b",
  fontSize: "14px",
  lineHeight: "1.6",
  margin: "0 0 8px",
  textAlign: "center" as const,
};
