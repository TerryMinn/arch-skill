
import { ReportBugSchema, ReportBugType } from "@/types/report-bug";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import emailjs from '@emailjs/browser';
import { useState } from "react";


const InitialValue: ReportBugType = {   
    title: "",
    description: "",
    severity: "low",
}

const useReportBug = () => {
    
    
    const [isPending,setIsPending] = useState(false);

    const formData = useForm<ReportBugType>({
             defaultValues: InitialValue,
                resolver: zodResolver(ReportBugSchema),
        })
        
    const onSubmit = async (data: ReportBugType) => {



                try {   
                    setIsPending(true); 
                  await emailjs.send(
                       process.env.NEXT_PUBLIC_EMAIL_JS_SERVICE_ID as string,          
                        process.env.NEXT_PUBLIC_EMAIL_JS_TEMPLATE_ID as string,         
                        data,
                        process.env.NEXT_PUBLIC_EMAIL_JS_PUBLIC_KEY as string        
                    )  
                    toast.success("Bug report submitted successfully!");
                    formData.reset(InitialValue);

                } catch (e) {
                    console.log(e);
                     toast.error("Failed to submit the bug report. Please try again.");
                }finally{
                    setIsPending(false);
                }
            };

  return {formData,onSubmit,isPending};
}   


export default useReportBug;