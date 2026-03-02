export const userUnbannedTemplate = async () => {
  const supportEmail = "support@hintharproperty.com";
  const emailHtml = `
<!DOCTYPE html>
<html lang="my">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Account Reactivation Notice - Hinthar Property</title>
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
            background: linear-gradient(135deg, #28a745 0%, #218838 100%);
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
            color: #28a745;
            margin-bottom: 20px;
            font-weight: 600;
        }
        
        .message {
            font-size: 16px;
            color: #5a6c7d;
            margin-bottom: 30px;
            line-height: 1.8;
        }
        
        .reactivation-box {
            background-color: #f8f9fa;
            border-radius: 10px;
            padding: 25px;
            margin: 30px 0;
            border-left: 4px solid #28a745;
            text-align: center;
        }
        
        .reactivation-icon {
            font-size: 48px;
            color: #28a745;
            margin-bottom: 15px;
        }
        
        .reactivation-text {
            font-size: 18px;
            color: #28a745;
            margin-bottom: 15px;
            font-weight: 600;
        }
        
        .login-button {
            display: inline-block;
            background: linear-gradient(135deg, #28a745 0%, #218838 100%);
            color: #ffffff;
            text-decoration: none;
            padding: 16px 45px;
            border-radius: 50px;
            font-size: 18px;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(40, 167, 69, 0.4);
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-top: 15px;
        }
        
        .login-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(40, 167, 69, 0.6);
        }
        
        .benefits {
            margin-top: 40px;
            padding: 30px;
            background-color: #f8f9fa;
            border-radius: 10px;
            text-align: left;
        }
        
        .benefits-title {
            font-size: 18px;
            color: #2c3e50;
            margin-bottom: 15px;
            font-weight: 600;
        }
        
        .benefits-list {
            font-size: 15px;
            color: #5a6c7d;
            margin: 0;
            line-height: 1.8;
        }
        
        .benefits-list li {
            margin-bottom: 10px;
            padding-left: 5px;
        }
        
        .guidelines {
            margin-top: 30px;
            padding: 20px;
            background-color: #d4edda;
            border-radius: 8px;
            border-left: 4px solid #28a745;
            text-align: left;
        }
        
        .guidelines-title {
            font-size: 16px;
            color: #155724;
            margin-bottom: 10px;
            font-weight: 600;
        }
        
        .guidelines-text {
            font-size: 14px;
            color: #155724;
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
        
        .support-note {
            margin-top: 30px;
            padding: 20px;
            background-color: #e2e3e5;
            border-radius: 8px;
            border-left: 4px solid #6c757d;
        }
        
        .support-text {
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
            
            .reactivation-box, .benefits {
                padding: 20px;
            }
            
            .login-button {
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
                <img src="https://hinthar.sfo3.digitaloceanspaces.com/meta/icon.png" width="80" height="80" alt="Hinthar Property Logo" />
            </div>
            <h1 class="brand-name">Hinthar Property</h1>
        </div>
        
        <div class="content">
            <h2 class="title">အကောင့် အသုံးပြုခွင့် ပြန်လည်ဖွင့်လှစ်ခြင်း</h2>
            
            <p class="message">
                Hinthar Property မှ ဝမ်းမြောက်ဖွယ် သတင်းကောင်း<br>
                သင်၏ အကောင့်အသုံးပြုခွင့်ကို ပြန်လည်ဖွင့်လှစ်ပေးလိုက်ပါသည်။
            </p>
            
            <div class="reactivation-box">
                <div class="reactivation-icon">✓</div>
                <div class="reactivation-text">သင့်အကောင့် ပြန်လည်အသက်ဝင်ပါပြီ</div>
                <p class="message">
                    ယခုအခါ သင့်အကောင့်ကို ပုံမှန်အတိုင်း အသုံးပြုနိုင်ပါပြီ။<br>
                    အောက်ပါခလုတ်ကို နှိပ်ပြီး သင့်အကောင့်ထဲသို့ ဝင်ရောက်နိုင်ပါသည်။
                </p>
                <a href="https://hintharproperty.com/login" class="login-button">
                    အကောင့်ထဲသို့ ဝင်ရောက်မည်
                </a>
            </div>
            
            <div class="benefits">
                <h3 class="benefits-title">ပြန်လည်ရရှိလာသည့် အခွင့်အရေးများ</h3>
                <ul class="benefits-list">
                    <li>• သင်၏ အကောင့်သို့ ဝင်ရောက်ခွင့် ပြန်လည်ရရှိခြင်း</li>
                    <li>• ပိုင်ဆိုင်မှုများကို ကြည့်ရှု့ခွင့် ပြန်လည်ရရှိခြင်း</li>
                    <li>• မက်ဆေ့ချ်စနစ်ကို အသုံးပြုခွင့် ပြန်လည်ရရှိခြင်း</li>
                    <li>• အကောင့်ဆက်တင်များကို ပြင်ဆင်ခွင့် ပြန်လည်ရရှိခြင်း</li>
                    <li>• ပိုင်ဆိုင်မှုစာရင်းကို စီမံခွင့် ပြန်လည်ရရှိခြင်း</li>
                </ul>
            </div>
            
            <div class="guidelines">
                <h4 class="guidelines-title">အကောင့်ကို စောင့်ရှောက်ရန် အကြံပြုချက်များ</h4>
                <p class="guidelines-text">
                    • ကျွန်ုပ်တို့၏ ဝန်ဆောင်မှုစည်းမျဉ်းများကို လေးစားလိုက်နာပါ<br>
                    • အခြားအသုံးပြုသူများကို လေးစားမှုဖြင့် ဆက်သွယ်ပါ<br>
                    • သင့်အကောင့်လုံခြုံရေးအတွက် ခိုင်မာသောစကားဝှက်ကို အသုံးပြုပါ<br>
                    • မည်သည့်ပြဿနာရှိပါက ကြိုတင်ဆက်သွယ်မေးမြန်းပါ
                </p>
            </div>
            
            <div class="support-note">
                <p class="support-text">
                    <strong>အကူအညီလိုပါက:</strong> အကောင့်အသုံးပြုမှုဆိုင်ရာ မေးခွန်းများ သို့မဟုတ် 
                    အခက်အခဲများရှိပါက <strong>${supportEmail}</strong> သို့ ဆက်သွယ်နိုင်ပါသည်။ 
                    ကျွန်ုပ်တို့၏ အထောက်အကူပြုအဖွဲ့သည် သင့်အား ကူညီရန် အသင့်ရှိနေပါသည်။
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

export default userUnbannedTemplate;
