export const userBannedTemplate = async (reason: string) => {
  const supportEmail = "support@hintharproperty.com";
  const emailHtml = `
<!DOCTYPE html>
<html lang="my">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Account Suspension Notice - Hinthar Property</title>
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
            background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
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
        
        .title {
            font-size: 24px;
            color: #dc3545;
            margin-bottom: 20px;
            font-weight: 600;
        }
        
        .message {
            font-size: 16px;
            color: #5a6c7d;
            margin-bottom: 30px;
            line-height: 1.8;
        }
        
        .reason-box {
            background-color: #f8f9fa;
            border-radius: 10px;
            padding: 25px;
            margin: 30px 0;
            border-left: 4px solid #dc3545;
            text-align: left;
        }
        
        .reason-title {
            font-size: 18px;
            color: #dc3545;
            margin-bottom: 15px;
            font-weight: 600;
        }
        
        .reason-text {
            font-size: 15px;
            color: #495057;
            margin: 0;
            line-height: 1.6;
        }
        
        .action-section {
            margin-top: 40px;
            padding: 30px;
            background-color: #f8f9fa;
            border-radius: 10px;
            text-align: left;
        }
        
        .action-title {
            font-size: 18px;
            color: #2c3e50;
            margin-bottom: 15px;
            font-weight: 600;
        }
        
        .action-text {
            font-size: 15px;
            color: #5a6c7d;
            margin-bottom: 20px;
            line-height: 1.6;
        }
        
        .contact-button {
            display: inline-block;
            background: linear-gradient(135deg, #6c757d 0%, #495057 100%);
            color: #ffffff;
            text-decoration: none;
            padding: 14px 35px;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(108, 117, 125, 0.3);
            transition: all 0.3s ease;
            margin-top: 10px;
        }
        
        .contact-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(108, 117, 125, 0.4);
        }
        
        .support-email {
            display: inline-block;
            margin-left: 15px;
            font-size: 15px;
            color: #495057;
            font-weight: 500;
        }
        
        .consequences {
            margin-top: 30px;
            padding: 20px;
            background-color: #f8d7da;
            border-radius: 8px;
            border-left: 4px solid #dc3545;
            text-align: left;
        }
        
        .consequences-title {
            font-size: 16px;
            color: #721c24;
            margin-bottom: 10px;
            font-weight: 600;
        }
        
        .consequences-text {
            font-size: 14px;
            color: #721c24;
            margin: 0;
            line-height: 1.6;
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
        
        .notice {
            margin-top: 30px;
            padding: 20px;
            background-color: #e2e3e5;
            border-radius: 8px;
            border-left: 4px solid #6c757d;
        }
        
        .notice-text {
            font-size: 13px;
            color: #383d41;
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
            
            .title {
                font-size: 20px;
            }
            
            .reason-box, .action-section {
                padding: 20px;
            }
            
            .contact-button {
                padding: 12px 25px;
                font-size: 14px;
                display: block;
                text-align: center;
                margin-bottom: 15px;
            }
            
            .support-email {
                display: block;
                margin-left: 0;
                text-align: center;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <div class="logo-placeholder">
                <img src="https://hinthar.sfo3.digitaloceanspaces.com/meta/icon.png" width="80" height="80" alt="Hinthar Property Logo" />
            </div>
            <h1 class="brand-name">Hinthar Property</h1>
        </div>
        
        <div class="content">
            <h2 class="title">အကောင့် အသုံးပြုခွင့် ပိတ်ပင်ခြင်း</h2>
            
            <p class="message">
                Hinthar Property မှ ကြိုတင်အသိပေးခြင်း<br>
                သင်၏ အကောင့်အသုံးပြုခွင့်ကို ပိတ်ပင်လိုက်ပါသည်။
            </p>
            
            <div class="reason-box">
                <h3 class="reason-title">ပိတ်ပင်ရသည့် အကြောင်းရင်း</h3>
                <p class="reason-text">${reason}</p>
            </div>
            
            <div class="action-section">
                <h3 class="action-title">ဆက်သွယ်ရန်</h3>
                <p class="action-text">
                    အကယ်၍ ဤဆုံးဖြတ်ချက်နှင့် ပတ်သက်၍ မေးခွန်းများ သို့မဟုတ် အယူခံလိုပါက၊ 
                    ကျေးဇူးပြု၍ အောက်ပါနည်းလမ်းဖြင့် ဆက်သွယ်ပါ။
                </p>
                <a href="mailto:${supportEmail}" class="contact-button">
                    အထောက်အကူပြု အဖွဲ့ကို ဆက်သွယ်မည်
                </a>
                <span class="support-email">သို့မဟုတ်: ${supportEmail}</span>
            </div>
            
            <div class="consequences">
                <h4 class="consequences-title">ပိတ်ပင်ခံရခြင်း၏ နောက်ဆက်တွဲဆိုးကျိုးများ</h4>
                <p class="consequences-text">
                    • သင်၏ အကောင့်သို့ ဝင်ရောက်ခွင့် ပိတ်ပင်ခံရမည်<br>
                    • ပိုင်ဆိုင်မှုများကို ကြည့်ရှု့ခွင့် ရပ်ဆိုင်းထားမည်<br>
                    • မက်ဆေ့ချ်စနစ်ကို အသုံးပြု၍မရနိုင်တော့ပါ<br>
                    • အကောင့်ဆက်တင်များကို ပြင်ဆင်၍မရနိုင်တော့ပါ
                </p>
            </div>
            
            <div class="notice">
                <p class="notice-text">
                    <strong>သတိပေးချက်:</strong> ဤအီးမေးလ်သည် Hinthar Property ၏ တရားဝင်ဆုံးဖြတ်ချက်ဖြစ်ပါသည်။ 
                    အကောင့်အသုံးပြုခွင့် ပိတ်ပင်ခြင်းနှင့် ပတ်သက်သည့် ဆက်သွယ်ရမည့် အီးမေးလ်လိပ်စာမှာ 
                    <strong>${supportEmail}</strong> သာဖြစ်ကြောင်း သတိပြုပါ။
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
  `;

  return emailHtml;
};

export default userBannedTemplate;
