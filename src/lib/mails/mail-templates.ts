export const verifyEmailTemplate = async (verificationUrl: string) => {
  const emailHtml = `
<!DOCTYPE html>
<html lang="my">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification - Hinthar Property</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f8f9fa;
            line-height: 1.6;
        }
        
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .header {
            background: linear-gradient(135deg, #e7c873 0%, #d4b55a 100%);
            padding: 40px 30px;
            text-align: center;
            color: #ffffff;
        }
        
        .logo-placeholder {
            width: 80px;
            height: 80px;
            background-color: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            margin: 0 auto 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            font-weight: bold;
            color: #ffffff;
        }
        
        .brand-name {
            font-size: 28px;
            font-weight: bold;
            margin: 0;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .content {
            padding: 50px 40px;
            text-align: center;
        }
        
        .greeting {
            font-size: 24px;
            color: #2c3e50;
            margin-bottom: 20px;
            font-weight: 600;
        }
        
        .message {
            font-size: 16px;
            color: #5a6c7d;
            margin-bottom: 35px;
            line-height: 1.8;
        }
        
        .verify-button {
            display: inline-block;
            background: linear-gradient(135deg, #e7c873 0%, #d4b55a 100%);
            color: #ffffff;
            text-decoration: none;
            padding: 16px 40px;
            border-radius: 50px;
            font-size: 18px;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(231, 200, 115, 0.4);
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        .verify-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(231, 200, 115, 0.6);
        }
        
        .alternative-link {
            margin-top: 40px;
            padding: 25px;
            background-color: #f8f9fa;
            border-radius: 10px;
            border-left: 4px solid #e7c873;
        }
        
        .alternative-text {
            font-size: 14px;
            color: #6c757d;
            margin-bottom: 15px;
        }
        
        .url-text {
            font-size: 13px;
            color: #e7c873;
            word-break: break-all;
            background-color: #ffffff;
            padding: 12px;
            border-radius: 6px;
            border: 1px solid #e9ecef;
            font-family: 'Courier New', monospace;
        }
        
        .footer {
            background-color: #2c3e50;
            color: #ffffff;
            padding: 30px;
            text-align: center;
        }
        
        .footer-text {
            font-size: 14px;
            margin: 0;
            opacity: 0.8;
        }
        
        .security-note {
            margin-top: 30px;
            padding: 20px;
            background-color: #fff3cd;
            border-radius: 8px;
            border-left: 4px solid #ffc107;
        }
        
        .security-text {
            font-size: 13px;
            color: #856404;
            margin: 0;
        }
        
        @media (max-width: 600px) {
            .email-container {
                margin: 0;
                box-shadow: none;
            }
            
            .content {
                padding: 30px 20px;
            }
            
            .header {
                padding: 30px 20px;
            }
            
            .brand-name {
                font-size: 24px;
            }
            
            .greeting {
                font-size: 20px;
            }
            
            .verify-button {
                padding: 14px 30px;
                font-size: 16px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <div class="logo-placeholder">
               <img src="https://newjob.sgp1.cdn.digitaloceanspaces.com/hinthar/property/icon.png" width="80" height="80" alt="Hinthar Property Logo" />
            </div>
            <h1 class="brand-name">Hinthar Property</h1>
        </div>
        
        <div class="content">
            <h2 class="greeting">မင်္ဂလာပါ!</h2>
            
            <p class="message">
                Hinthar Property တွင် အကောင့်ဖွင့်ခြင်းအတွက် ကျေးဇူးတင်ပါသည်။<br>
                သင့်အီးမေးလ်လိပ်စာကို အတည်ပြုရန် အောက်ပါခလုတ်ကို နှိပ်ပါ။
            </p>
            
            <a href="${verificationUrl}" class="verify-button">
                အီးမေးလ် အတည်ပြုမည်
            </a>
            
            <div class="alternative-link">
                <p class="alternative-text">
                    အကယ်၍ ခလုတ်က အလုပ်မလုပ်ပါက အောက်ပါ လင့်ခ်ကို ကော်ပီကူး၍ browser တွင် ဖွင့်ပါ:
                </p>
                <div class="url-text">${verificationUrl}</div>
            </div>
            
            <div class="security-note">
                <p class="security-text">
                    <strong>လုံခြုံရေးသတိပေးချက်:</strong> ဤအီးမေးလ်သည် ၂၄ နာရီအတွင်း သက်တမ်းကုန်ဆုံးမည်ဖြစ်ပါသည်။ 
                    အကယ်၍ သင်က ဤအကောင့်ကို မဖွင့်ခဲ့ပါက ဤအီးမေးလ်ကို လျစ်လျူရှုနိုင်ပါသည်။
                </p>
            </div>
        </div>
        
        <div class="footer">
            <p class="footer-text">
                © 2024 Hinthar Property. All rights reserved.<br>
                ဤအီးမေးလ်သည် အလိုအလျောက် ပို့ထားခြင်းဖြစ်ပါသည်။ ကျေးဇူးပြု၍ reply မပြန်ပါနှင့်။
            </p>
        </div>
    </div>
</body>
</html>
  `.replace(/{{VERIFICATION_URL}}/g, verificationUrl);

  return emailHtml;
};
export default verifyEmailTemplate;
