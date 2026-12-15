"use client";

import { useState, useEffect, useMemo } from "react";

import { Field, FieldSet, FieldContent, FieldLabel, FieldTitle } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "cn"


import { DDL } from "@/app/components/ddl"

export default function Home() {

  
  const [time, setTime] = useState<Date | null>(new Date());
  
  const [selectedValue, setSelectedValue] = useState("first");

  useEffect(() => {
    const tick = () => setTime(new Date());
    const initial = setTimeout(tick, 0);   
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    }
  }, []);

  const formattedTime = useMemo<string>(() => {
    if (time === null) {
      return ``;
    }
    const hours = (time.getHours() % 12 || 12).toString().padStart(2, "0"); 
    const minutes = time.getMinutes().toString().padStart(2, "0"); 
    const seconds = time.getSeconds().toString().padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`; 
  }, [time]); 

  const minutes = time?.getMinutes();  

  
  return (
    <div className="flex p-12 justify-center items-center flex-col bg-secondary">

      <RadioGroup defaultValue="first" value={selectedValue} onValueChange={setSelectedValue} className="max-w-m flex flex-col md:flex-row justify-between">
        
          <FieldSet className={cn(
              "w-full",
              (minutes! < 15 && selectedValue != "first")
                ? "text-unselected bg-stone-900" 
                : "")}>
            <FieldLabel htmlFor="r1" >
              <Field orientation="vertical">
                <FieldContent>
                  <FieldTitle>
                    <DDL num={'1'} defaultIcon={'bookCheck'}/>
                  </FieldTitle>
                </FieldContent>
                <RadioGroupItem value="first" id="r1" />
              </Field>
            </FieldLabel>
          </FieldSet>
              
          <FieldSet className={cn(
              "w-full",
              (minutes! >= 15 && minutes! < 30 && selectedValue != "second")
                ? "text-unselected bg-stone-900 w-full" 
                : "w-full")}>
            <FieldLabel htmlFor="r2">
              <Field orientation="vertical">
                <FieldContent>
                  <FieldTitle>
                    <DDL num={'2'} defaultIcon={'brain'}/>
                </FieldTitle>
                </FieldContent>
                  <RadioGroupItem value="second" id="r2" />
              </Field>
            </FieldLabel>
          </FieldSet>

          <FieldSet className={cn(
              "w-full",
              (minutes! >= 30 && minutes! < 45 && selectedValue != "third")
                ? "text-unselected bg-stone-900 w-full" 
                : "w-full")}>
            <FieldLabel htmlFor="r3">
              <Field orientation="vertical">
                <FieldContent>
                  <FieldTitle>
                    <DDL num={'3'} defaultIcon={'bookOpenText'}/>
                  </FieldTitle>
                </FieldContent>
                  <RadioGroupItem value="third" id="r3" />
              </Field>
            </FieldLabel>
          </FieldSet>

          <FieldSet className={cn(
              "w-full",
              (minutes! >= 45 && selectedValue != "fourth")
                ? "text-unselected bg-stone-900 w-full" 
                : "w-full")}>
            <FieldLabel htmlFor="r4">
              <Field orientation="vertical">
                <FieldContent>
                  <FieldTitle>
                    <DDL num={'4'} defaultIcon={'cog'}/>
                </FieldTitle>
                </FieldContent>
                  <RadioGroupItem value="fourth" id="r4" />
              </Field>
            </FieldLabel>
          </FieldSet>
            
        </RadioGroup>

        <div className="p-4">{formattedTime}</div>

      
    </div>
  );
}
