"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { Search, Smile } from "lucide-react";
import { useEffect, useState } from "react";

interface EmojiPickerProps {
  onEmojiSelect?: (emoji: string) => void;
  className?: string;
  defaultValue?: string;
}

const EMOJI_KEYWORDS: Record<string, string[]> = {
  "😀": ["grinning", "happy", "smile"],
  "😃": ["smile", "joy"],
  "😄": ["laugh", "smile"],
  "😁": ["big", "smile"],
  "😂": ["laugh", "tear", "funny"],
  "🤣": ["lol", "rolling"],
  "😅": ["sweat", "relief"],
  "😊": ["smile", "blush"],
  "😉": ["wink"],
  "😍": ["love", "heart", "eyes"],
  "🥰": ["love", "hearts"],
  "😘": ["kiss"],
  "😗": ["kiss"],
  "😚": ["kiss"],
  "😙": ["kiss"],
  "😋": ["yummy", "tasty"],
  "😜": ["tongue", "playful"],
  "🤪": ["crazy"],
  "😢": ["cry"],
  "😭": ["cry"],
  "😡": ["angry"],
  "😠": ["angry"],
  "😤": ["pout"],
  "❤️": ["heart", "love"],
  "🔥": ["fire", "lit"],
  "⭐": ["star"],
  "🌟": ["star"],
  "🍎": ["apple", "fruit"],
  "🍕": ["pizza", "food"],
  "🐶": ["dog", "animal"],
  "🐱": ["cat", "animal"],
  "⚽": ["football", "soccer"],
  "✈️": ["plane", "travel"],
  "🚗": ["car"],
};

const EMOJI_CATEGORIES = {
  Smileys: [
    "😀",
    "😃",
    "😄",
    "😁",
    "😆",
    "😅",
    "🤣",
    "😂",
    "🙂",
    "🙃",
    "😉",
    "😊",
    "😇",
    "🥰",
    "😍",
    "🤩",
    "😘",
    "😗",
    "😚",
    "😙",
    "🥲",
    "😋",
    "😛",
    "😜",
    "🤪",
    "😌",
    "😔",
    "😑",
    "😐",
    "😏",
    "😒",
    "🙁",
    "😲",
    "😞",
    "😖",
    "😢",
    "😭",
    "😤",
    "😠",
    "😡",
    "🤬",
    "😈",
    "👿",
    "💀",
    "☠️",
    "💩",
    "🤡",
    "👹",
    "👺",
    "👻",
    "👽",
    "👾",
    "🤖",
  ],
  People: [
    "👋",
    "🤚",
    "🖐️",
    "✋",
    "🖖",
    "👌",
    "🤌",
    "🤏",
    "✌️",
    "🤞",
    "🫰",
    "🤟",
    "🤘",
    "🤙",
    "👍",
    "👎",
    "👊",
    "👏",
    "🙌",
    "👐",
    "🫲",
    "🫳",
    "🤲",
    "🤝",
    "🤜",
    "🤛",
    "🦵",
    "🦶",
    "👂",
    "👃",
    "🧠",
    "🦷",
    "🦴",
    "👀",
    "👁️",
    "👅",
    "👄",
  ],
  Animals: [
    "🐶",
    "🐱",
    "🐭",
    "🐹",
    "🐰",
    "🦊",
    "🐻",
    "🐼",
    "🐨",
    "🐯",
    "🦁",
    "🐮",
    "🐷",
    "🐽",
    "🐸",
    "🐵",
    "🙈",
    "🙉",
    "🙊",
    "🐒",
    "🐔",
    "🐧",
    "🐦",
    "🐤",
    "🐣",
    "🐥",
    "🦆",
    "🦅",
    "🦉",
    "🦇",
    "🐺",
    "🐗",
    "🐴",
    "🦄",
    "🐝",
    "🪱",
    "🐛",
    "🦋",
    "🐌",
    "🐞",
    "🐜",
    "🪰",
    "🐢",
    "🐍",
    "🐙",
    "🦑",
    "🦐",
    "🦞",
    "🦀",
    "🐡",
    "🐠",
    "🐟",
    "🐬",
    "🐳",
    "🐋",
    "🦈",
  ],
  Food: [
    "🍏",
    "🍎",
    "🍐",
    "🍊",
    "🍋",
    "🍌",
    "🍉",
    "🍇",
    "🍓",
    "🫐",
    "🍈",
    "🍒",
    "🍑",
    "🥭",
    "🍍",
    "🥥",
    "🥑",
    "🍆",
    "🍅",
    "🍄",
    "🥒",
    "🥬",
    "🥦",
    "🌽",
    "🍞",
    "🥐",
    "🥖",
    "🥨",
    "🧀",
    "🥚",
    "🍳",
    "🧈",
    "🥞",
    "🥓",
    "🥔",
    "🍟",
    "🍗",
    "🍖",
    "🌭",
    "🍔",
    "🍟",
    "🍕",
    "🥪",
    "🥙",
    "🧆",
    "🌮",
    "🌯",
    "🥗",
    "🥘",
    "🥫",
    "🍝",
    "🍜",
    "🍲",
    "🍛",
    "🍣",
    "🍱",
    "🥟",
    "🦪",
    "🍤",
    "🍙",
    "🍚",
    "🍘",
    "🍥",
    "🥠",
    "🥮",
    "🍢",
    "🍡",
    "🍧",
    "🍨",
    "🍦",
    "🍰",
    "🎂",
    "🧁",
    "🍮",
    "🍭",
    "🍬",
    "🍫",
    "🍿",
    "🍩",
    "🍪",
    "🌰",
    "🍯",
    "🥛",
    "🍼",
    "☕",
    "🍵",
    "🍶",
    "🍾",
    "🍷",
    "🍸",
    "🍹",
    "🍺",
    "🍻",
    "🥂",
    "🥃",
  ],
  Activity: [
    "⚽",
    "🏀",
    "🏈",
    "⚾",
    "🥎",
    "🎾",
    "🏐",
    "🏉",
    "🥏",
    "🎳",
    "🏓",
    "🏸",
    "🏒",
    "🏑",
    "🥍",
    "🏏",
    "🥅",
    "⛳",
    "⛸️",
    "🎣",
    "🎽",
    "🎿",
    "⛷️",
    "🏂",
    "🪂",
    "🛼",
    "🛹",
    "🛷",
    "🥌",
    "🎯",
    "🪀",
    "🪃",
    "🎪",
    "🎨",
    "🎬",
    "🎤",
    "🎧",
    "🎼",
    "🎹",
    "🥁",
    "🎷",
    "🎺",
    "🎸",
    "🪕",
    "🎻",
    "🎲",
    "♟️",
    "🎯",
    "🎳",
    "🎮",
    "🎰",
    "🧩",
  ],
  Travel: [
    "🚗",
    "🚕",
    "🚙",
    "🚌",
    "🚎",
    "🏎️",
    "🚓",
    "🚑",
    "🚒",
    "🚐",
    "🛻",
    "🚚",
    "🚛",
    "🚜",
    "🏍️",
    "🏎️",
    "🛵",
    "🦯",
    "🦽",
    "🦼",
    "🛺",
    "🚲",
    "🛴",
    "🛹",
    "🛼",
    "🚏",
    "⛽",
    "🚨",
    "🚔",
    "🚍",
    "🚘",
    "🚖",
    "🚡",
    "🚠",
    "🚟",
    "🚃",
    "🚋",
    "🚞",
    "🚝",
    "🚄",
    "🚅",
    "🚈",
    "�2",
    "🚝",
    "🚄",
    "🚅",
    "🚈",
    "🚇",
    "🚆",
    "🚇",
    "🚊",
    "🚉",
    "✈️",
    "🛫",
    "🛬",
    "🛰️",
    "🚁",
    "🛶",
    "⛵",
    "🚤",
    "🛳️",
    "⛴️",
    "🛥️",
  ],
  Objects: [
    "⌚",
    "📱",
    "📲",
    "💻",
    "⌨️",
    "🖥️",
    "🖨️",
    "🖱️",
    "🖲️",
    "🕹️",
    "🗜️",
    "💽",
    "💾",
    "💿",
    "📀",
    "📧",
    "📨",
    "📩",
    "📤",
    "📥",
    "📦",
    "🏷️",
    "🧾",
    "📪",
    "📫",
    "📬",
    "📭",
    "📮",
    "✏️",
    "✒️",
    "🖋️",
    "🖊️",
    "🖌️",
    "🖍️",
    "📝",
    "📁",
    "📂",
    "📅",
    "📆",
    "🗒️",
    "🗓️",
    "📇",
    "📈",
    "📉",
    "📊",
    "📋",
    "📌",
    "📍",
    "📎",
    "🖇️",
    "📐",
    "📏",
    "🧮",
    "📓",
    "📔",
    "📒",
    "📕",
    "📖",
    "📗",
    "📘",
    "📙",
    "📚",
    "📰",
    "🧷",
    "🧹",
    "🧺",
    "🧻",
    "🧼",
    "🧽",
    "🧯",
    "💄",
    "💅",
    "💆",
    "💇",
    "🆑",
    "🆒",
    "🆓",
    "🆔",
    "🆕",
    "🆖",
    "🆗",
    "🆘",
    "🆙",
    "🆚",
  ],
  Symbols: [
    "❤️",
    "🧡",
    "💛",
    "💚",
    "💙",
    "💜",
    "🖤",
    "🤍",
    "🤎",
    "💔",
    "💕",
    "💞",
    "💓",
    "💗",
    "💖",
    "💘",
    "💝",
    "💟",
    "👋",
    "🤚",
    "🖐️",
    "✋",
    "🖖",
    "👌",
    "🤌",
    "🤏",
    "✌️",
    "🤞",
    "🫰",
    "🤟",
    "🤘",
    "🤙",
    "👍",
    "👎",
    "👊",
    "👏",
    "🙌",
    "👐",
    "🫲",
    "🫳",
    "🤲",
    "🤝",
    "🤜",
    "🤛",
    "⭐",
    "🌟",
    "✨",
    "⚡",
    "☄️",
    "💥",
    "🔥",
    "🌪️",
    "🌈",
    "☀️",
    "🌤️",
    "⛅",
    "🌥️",
    "☁️",
    "🌦️",
    "🌧️",
    "⛈️",
    "🌩️",
    "🌨️",
    "❄️",
    "☃️",
    "⛄",
    "🌬️",
    "💨",
    "💧",
    "💦",
    "☔",
  ],
};

export default function EmojiPicker({
  onEmojiSelect,
  className,
  defaultValue,
}: EmojiPickerProps) {
  const [open, setOpen] = useState(false);
  const [emoji, setEmoji] = useState<string | null>(defaultValue ?? null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Smileys");

  useEffect(() => {
    if (defaultValue !== undefined) {
      setEmoji(defaultValue || null);
    }
  }, [defaultValue]);

  const filteredEmojis =
    search.trim() === ""
      ? EMOJI_CATEGORIES[activeCategory as keyof typeof EMOJI_CATEGORIES]
      : Object.values(EMOJI_CATEGORIES)
          .flat()
          .filter((emoji) => {
            const keyword = search.toLowerCase();
            const tags = EMOJI_KEYWORDS[emoji] || [];
            return tags.some((t) => t.toLowerCase().includes(keyword));
          });

  const handleEmojiClick = (emoji: string) => {
    onEmojiSelect?.(emoji);
    setEmoji(emoji);
    setOpen(false);
    setSearch("");
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          type={"button"}
          className={cn("h-10 w-10 bg-transparent", className)}
          title="Pick an emoji"
        >
          {emoji ? <p>{emoji}</p> : <Smile className="h-4 w-4" />}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 p-0 max-h-[250px] custom-scroll-bar overflow-y-scroll"
        align="start"
        onInteractOutside={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <div className="space-y-3 p-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search emoji..."
              className="pl-8"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Emoji Tabs */}
          {search === "" && (
            <Tabs
              value={activeCategory}
              onValueChange={setActiveCategory}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-5 h-auto gap-1 bg-transparent">
                <TabsTrigger value="Smileys" className="text-lg px-2 py-1">
                  😊
                </TabsTrigger>
                <TabsTrigger value="People" className="text-lg px-2 py-1">
                  👋
                </TabsTrigger>
                <TabsTrigger value="Animals" className="text-lg px-2 py-1">
                  🐶
                </TabsTrigger>
                <TabsTrigger value="Food" className="text-lg px-2 py-1">
                  🍎
                </TabsTrigger>
                <TabsTrigger value="Activity" className="text-lg px-2 py-1">
                  ⚽
                </TabsTrigger>
                <TabsTrigger value="Travel" className="text-lg px-2 py-1">
                  🚗
                </TabsTrigger>
                <TabsTrigger value="Objects" className="text-lg px-2 py-1">
                  ⌚
                </TabsTrigger>
                <TabsTrigger value="Symbols" className="text-lg px-2 py-1">
                  ❤️
                </TabsTrigger>
              </TabsList>

              {/* Emoji Grid */}
              {Object.keys(EMOJI_CATEGORIES).map((category) => (
                <TabsContent key={category} value={category} className="mt-3">
                  <ScrollArea className="h-72 w-full rounded-md border p-2">
                    <div className="grid grid-cols-8 gap-1">
                      {EMOJI_CATEGORIES[
                        category as keyof typeof EMOJI_CATEGORIES
                      ].map((emoji) => (
                        <button
                          type={"button"}
                          key={emoji + "_" + category.toString()}
                          onClick={(e) => {
                            handleEmojiClick(emoji);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded hover:bg-accent cursor-pointer text-xl transition-colors"
                          title={emoji}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>
              ))}
            </Tabs>
          )}

          {/* Search Results */}
          {search !== "" && (
            <ScrollArea className="h-72 w-full rounded-md border p-2">
              <div className="grid grid-cols-8 gap-1">
                {filteredEmojis.map((emoji) => (
                  <button
                    type={"button"}
                    key={emoji + "_search"}
                    onClick={() => handleEmojiClick(emoji)}
                    className="h-8 w-8 text-xl hover:bg-accent rounded flex items-center justify-center"
                  >
                    {emoji}
                  </button>
                ))}

                {filteredEmojis.length === 0 && (
                  <div className="text-center text-sm text-muted-foreground w-full col-span-8 py-6">
                    No emoji found
                  </div>
                )}
              </div>
            </ScrollArea>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
