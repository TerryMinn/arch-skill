"use client";
import { Rocket } from "lucide-react";
import { useState, useEffect } from "react";
import moment from "moment";

function CommingSoon() {
  const [targetDate] = useState(moment("2025-08-27T00:00:00").add(40, "days"));

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = moment();
      const duration = moment.duration(targetDate.diff(now));

      if (duration.asMilliseconds() > 0) {
        setTimeLeft({
          days: Math.floor(duration.asDays()),
          hours: duration.hours(),
          minutes: duration.minutes(),
          seconds: duration.seconds(),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Hero Icon */}
        <div className="flex justify-center">
          <div className="bg-primary/10 p-6 rounded-full">
            <Rocket className="h-16 w-16 text-primary" />
          </div>
        </div>

        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-balance">
            Something Amazing is{" "}
            <span className="text-primary">Coming Soon</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            {
              "We're working hard to bring you an incredible new experience. Be the first to know when we launch!"
            }
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="py-8">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Launch Countdown
          </h2>
          <div className="flex gap-4 justify-center">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="text-center">
                <div className="bg-card border border-border rounded-lg p-4 min-w-[80px]">
                  <div className="text-3xl font-bold">
                    {value.toString().padStart(2, "0")}
                  </div>
                  <div className="text-sm text-muted-foreground capitalize">
                    {unit}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-12 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Zayar It Company. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CommingSoon;
