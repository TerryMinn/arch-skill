export const agentRejectionTemplate = async (agentName: string) => {
  const emailHtml = `
<!DOCTYPE html>
<html lang="my">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Agent Application Update - Hinthar Property</title>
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

        .greeting {
            font-size: 24px;
            color: #2c3e50;
            margin-bottom: 20px;
            font-weight: 600;
        }

        .status-icon {
            font-size: 48px;
            color: #dc3545;
            margin-bottom: 20px;
        }

        .message {
            font-size: 16px;
            color: #5a6c7d;
            margin-bottom: 25px;
            line-height: 1.8;
            text-align: left;
        }

        .rejection-box {
            background-color: #f8f9fa;
            border-left: 4px solid #dc3545;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
            text-align: left;
        }

        .reason-box {
            background-color: #f8d7da;
            border: 1px solid #f5c6cb;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            text-align: left;
        }

        .reason-title {
            color: #721c24;
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 10px;
        }

        .reason-text {
            color: #721c24;
            font-size: 14px;
            line-height: 1.6;
            margin: 0;
        }

        .reapply-button {
            display: inline-block;
            background: linear-gradient(135deg, #6c757d 0%, #5a6268 100%);
            color: #ffffff;
            text-decoration: none;
            padding: 16px 40px;
            border-radius: 50px;
            font-size: 18px;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(108, 117, 125, 0.4);
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin: 20px 0;
        }

        .reapply-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(108, 117, 125, 0.6);
        }

        .next-steps {
            background-color: #fff3cd;
            border-radius: 10px;
            padding: 25px;
            margin: 30px 0;
            text-align: left;
            border-left: 4px solid #ffc107;
        }

        .next-steps-title {
            color: #856404;
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 15px;
        }

        .steps-list {
            margin: 0;
            padding-left: 20px;
            color: #856404;
        }

        .steps-list li {
            margin-bottom: 10px;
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
            background-color: #d1ecf1;
            border-radius: 8px;
            border-left: 4px solid #17a2b8;
        }

        .support-text {
            font-size: 14px;
            color: #0c5460;
            margin: 0;
        }

        .contact-info {
            background-color: #e2e3e5;
            border-radius: 8px;
            padding: 15px;
            margin: 20px 0;
            text-align: center;
        }

        .contact-text {
            font-size: 14px;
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

            .greeting {
                font-size: 20px;
            }

            .reapply-button {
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
            <div class="status-icon">⚠️</div>
            <h2 class="greeting">အကြောင်းကြားချက် - ${agentName} ရေ</h2>

            <p class="message">
                သင့်အေဂျင့်အကောင့် လျှောက်ထားမှုအား ပြန်လည်သုံးသပ်ပြီးနောက် ယခုအချိန်တွင် လက်မခံနိုင်ကြောင်း အသိပေးအပ်ပါသည်။<br>
                လျှောက်ထားမှုအတွက် ကျေးဇူးတင်ပါသည်။
            </p>

            <div class="rejection-box">
                <strong>သင့်အကောင့် အချက်အလက်များ:</strong><br>
                • အကောင့်အမျိုးအစား: Property Agent<br>
                • အတည်ပြုချက်အခြေအနေ: <span style="color: #dc3545;">Rejected ❌</span><br>
                • ဆုံးဖြတ်သည့်ရက်စွဲ: ${new Date().toLocaleDateString("my-MM")}
            </div>




            <div class="contact-info">
                <p class="contact-text">
                    ပိုမိုသိရှိလိုပါက ကျွန်ုပ်တို့၏ support team သို့ ဆက်သွယ်နိုင်ပါသည်
                </p>
            </div>

            <div class="support-note">
                <p class="support-text">
                    <strong>အကူအညီလိုအပ်ပါသလား?</strong><br>
                    မည်သည့်နည်းပညာပိုင်းဆိုင်ရာ ပြဿနာများ သို့မဟုတ် မေးခွန်းများအတွက် ကျွန်ုပ်တို့၏ support team သို့ ဆက်သွယ်နိုင်ပါသည်။<br>
                    Email: support@hintharproperty.com | Phone: 09-XXXXXXXX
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

export default agentRejectionTemplate;
