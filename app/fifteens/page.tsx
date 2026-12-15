"use client";

import { useState, useEffect, useMemo } from "react";

import { Field, FieldSet, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "cn"

import { Brain, Cog, BookCheck, BookOpenText, LayoutFreeform, Boxes } from "lucide-react"


export default function Home() {

  const components  = {
    'bookCheck': BookCheck,
    'brain': Brain,
    'cog': Cog,
    'bookOpenText': BookOpenText,
    'boxes': Boxes,
  }
  
  const [time, setTime] = useState<Date>(new Date());
  const [mounted, setMounted] = useState<boolean>(false);
  const [choice1, setChoice1] = useState('bookCheck');
  const [choice2, setChoice2] = useState('bookOpenText');
  const [choice3, setChoice3] = useState('cog');
  const [choice4, setChoice4] = useState('boxes');

  const Comp1 = components[choice1];
  const Comp2 = components[choice2];
  const Comp3 = components[choice3];
  const Comp4 = components[choice4];
  

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formattedTime = useMemo<string>(() => {
    if (!mounted) return "";
    const hours = (time.getHours() % 12 || 12).toString().padStart(2, "0"); 
    const minutes = time.getMinutes().toString().padStart(2, "0"); 
    const seconds = time.getSeconds().toString().padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`; 
  }, [time, mounted]); 

  const minutes = useMemo<number>(() => {
    if (!mounted) return 0;
    return time.getMinutes();
  }, [time, mounted]);

  const [selectedValue, setSelectedValue] = useState("first");
  
  return (
    <div className="flex p-12 justify-center items-center flex-col bg-secondary">

      <RadioGroup defaultValue="first" value={selectedValue} onValueChange={setSelectedValue} className="max-w-m flex flex-col md:flex-row justify-between">
        
          <FieldSet className={cn(
              "w-full",
              (minutes < 15 && selectedValue != "first")
                ? "text-unselected bg-stone-900" 
                : "")}>
            <FieldLabel htmlFor="r1" >
              <Field orientation="vertical">
                <FieldContent>
                  <FieldTitle>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Comp1 className="size-full"/> 
                        </Button> 
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => setChoice1('bookCheck')}>Tickets</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice1('brain')}>Learn</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice1('cog')}>Build</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice1('bookOpenText')}>Read</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice1('boxes')}>Multi</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </FieldTitle>
                </FieldContent>
                <RadioGroupItem value="first" id="r1" />
              </Field>
            </FieldLabel>
          </FieldSet>
              
          <FieldSet className={cn(
              "w-full",
              (minutes >= 15 && minutes < 30 && selectedValue != "second")
                ? "text-unselected bg-stone-900 w-full" 
                : "w-full")}>
            <FieldLabel htmlFor="r2">
              <Field orientation="vertical">
                <FieldContent>
                  <FieldTitle>
                  <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Comp2 className="size-full"/> 
                        </Button> 
                      </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setChoice2('bookCheck')}>Tickets</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setChoice2('brain')}>Learn</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setChoice2('cog')}>Build</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setChoice2('bookOpenText')}>Read</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setChoice2('boxes')}>Multi</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </FieldTitle>
                </FieldContent>
                  <RadioGroupItem value="second" id="r2" />
              </Field>
            </FieldLabel>
          </FieldSet>

          <FieldSet className={cn(
              "w-full",
              (minutes >= 30 && minutes < 45 && selectedValue != "third")
                ? "text-unselected bg-stone-900 w-full" 
                : "w-full")}>
            <FieldLabel htmlFor="r3">
              <Field orientation="vertical">
                <FieldContent>
                  <FieldTitle>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Comp3 className="size-full"/> 
                        </Button> 
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => setChoice3('bookCheck')}>Tickets</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice3('brain')}>Learn</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice3('cog')}>Build</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice3('bookOpenText')}>Read</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice3('boxes')}>Multi</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </FieldTitle>
                </FieldContent>
                  <RadioGroupItem value="third" id="r3" />
              </Field>
            </FieldLabel>
          </FieldSet>

          <FieldSet className={cn(
              "w-full",
              (minutes >= 45 && selectedValue != "fourth")
                ? "text-unselected bg-stone-900 w-full" 
                : "w-full")}>
            <FieldLabel htmlFor="r4">
              <Field orientation="vertical">
                <FieldContent>
                  <FieldTitle>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Comp4 className="size-full"/> 
                        </Button> 
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => setChoice4('bookCheck')}>Tickets</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice4('brain')}>Learn</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice4('cog')}>Build</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice4('bookOpenText')}>Read</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setChoice4('boxes')}>Multi</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
