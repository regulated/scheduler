"use client";

import { useState } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Button } from "@/components/ui/button"

import { Brain, Cog, BookCheck, BookOpenText, Boxes, ChessKnight, Earbuds } from "lucide-react"

const components  = {
  'bookCheck': BookCheck,
  'brain': Brain,
  'cog': Cog,
  'bookOpenText': BookOpenText,
  'chessKnight': ChessKnight,
  'earbuds': Earbuds,
  'boxes': Boxes,
}

type IconKey = keyof typeof components;

type DDLProps = {
  num: string;
  defaultIcon: IconKey;
};

export const DDL = ({ num, defaultIcon }: DDLProps) => {

  const [icon, setIcon] = useState<IconKey>(defaultIcon);
  const Comp = components[icon];

  return (
    <div id={num}>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="ghost" size="icon" aria-label="Choose type"></Button>}>
            <Comp className="size-full" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setIcon('bookCheck')}>Tickets</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setIcon('brain')}>Learn</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setIcon('cog')}>Build</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setIcon('bookOpenText')}>Read</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setIcon('chessKnight')}>Chess</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setIcon('earbuds')}>Spanish</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setIcon('boxes')}>Multi</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

