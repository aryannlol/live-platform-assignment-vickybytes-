'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';

type ChatMessage = {
  id: number;
  user: string;
  text: string;
  time: string;
};

const starterMessages: ChatMessage[] = [
  { id: 1, user: 'Host', text: 'Welcome everyone. Drop your city in chat.', time: '06:00 PM' },
  { id: 2, user: 'Riya', text: 'Watching from Kolkata.', time: '06:01 PM' },
  { id: 3, user: 'Sam', text: 'This setup looks clean.', time: '06:02 PM' }
];

const simulatedParticipants = ['Host', 'Riya', 'Sam', 'Aman', 'Neha', 'Leo'];

const simulatedLines = [
  'Audio is crisp now.',
  'That optimization tip was gold.',
  'Can you share that resource link?',
  'Joining from Bengaluru!',
  'This demo is smooth 🔥',
  'Can we get a quick recap at the end?',
  'Love this section, super clear.',
  'Chat is active today 👏'
];

function getCurrentTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (!parts.length) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function getUserStyle(name: string) {
  if (name === 'Host') {
    return {
      nameClass: 'text-seafoam',
      avatarClass: 'border-seafoam/60 bg-seafoam/20 text-seafoam'
    };
  }
  if (name === 'You') {
    return {
      nameClass: 'text-cyan-300',
      avatarClass: 'border-cyan-300/60 bg-cyan-400/20 text-cyan-200'
    };
  }
  return {
    nameClass: 'text-amber-200',
    avatarClass: 'border-white/25 bg-white/10 text-cloud'
  };
}

export default function ChatBox() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);
  const [reactionBursts, setReactionBursts] = useState<Array<{ id: number; emoji: string; left: number }>>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [showScrollToBottom, setShowScrollToBottom] = useState(false);
  const messageListRef = useRef<HTMLDivElement | null>(null);

  const totalMessages = useMemo(() => messages.length, [messages]);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    const value = input.trim();
    if (!value) return;

    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        user: 'You',
        text: value,
        time: getCurrentTime()
      }
    ]);
    setInput('');
  };

  const triggerReaction = (emoji: string) => {
    const burstId = Date.now() + Math.floor(Math.random() * 10000);
    const left = 18 + Math.random() * 64;
    setReactionBursts((prev) => [...prev, { id: burstId, emoji, left }]);
    window.setTimeout(() => {
      setReactionBursts((prev) => prev.filter((item) => item.id !== burstId));
    }, 1100);
  };

  useEffect(() => {
    const listEl = messageListRef.current;
    if (!listEl) return;

    // Keep scroll behavior contained within the chat panel to avoid page jumping on mobile.
    const distanceFromBottom = listEl.scrollHeight - listEl.scrollTop - listEl.clientHeight;
    const isNearBottom = distanceFromBottom < 120;

    if (isNearBottom) {
      listEl.scrollTo({ top: listEl.scrollHeight, behavior: 'smooth' });
    }

    setShowScrollToBottom(!isNearBottom);
  }, [messages]);

  useEffect(() => {
    const listEl = messageListRef.current;
    if (!listEl) return;

    const handleScroll = () => {
      const distanceFromBottom = listEl.scrollHeight - listEl.scrollTop - listEl.clientHeight;
      setShowScrollToBottom(distanceFromBottom > 120);
    };

    listEl.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      listEl.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToLatest = () => {
    const listEl = messageListRef.current;
    if (!listEl) return;
    listEl.scrollTo({ top: listEl.scrollHeight, behavior: 'smooth' });
  };

  useEffect(() => {
    let typingTimer: number | undefined;
    let liveTimer: number | undefined;

    const scheduleIncomingMessage = () => {
      const sender = simulatedParticipants[Math.floor(Math.random() * simulatedParticipants.length)];
      const line = simulatedLines[Math.floor(Math.random() * simulatedLines.length)];

      setTypingUsers((prev) => (prev.includes(sender) ? prev : [...prev, sender]));

      typingTimer = window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            user: sender,
            text: line,
            time: getCurrentTime()
          }
        ]);
        setTypingUsers((prev) => prev.filter((user) => user !== sender));
      }, 900 + Math.floor(Math.random() * 1300));

      liveTimer = window.setTimeout(scheduleIncomingMessage, 3200 + Math.floor(Math.random() * 2600));
    };

    liveTimer = window.setTimeout(scheduleIncomingMessage, 2200);

    return () => {
      if (typingTimer) window.clearTimeout(typingTimer);
      if (liveTimer) window.clearTimeout(liveTimer);
    };
  }, []);

  return (
    <aside className="glass relative flex h-[420px] flex-col rounded-2xl border border-white/10 shadow-[0_14px_34px_rgba(0,0,0,0.35)] lg:h-[480px] xl:h-[520px]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <h2 className="font-heading text-lg font-semibold text-cloud">Live Chat</h2>
        <span className="text-xs font-medium text-cloud/60">{totalMessages} messages</span>
      </div>

      <div ref={messageListRef} className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`chat-enter flex items-start gap-2 ${message.user === 'You' ? 'justify-end' : ''}`}
          >
            {message.user !== 'You' ? (
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${getUserStyle(message.user).avatarClass}`}
                aria-hidden="true"
              >
                {getInitials(message.user)}
              </span>
            ) : null}

            <div
              className={`max-w-[82%] rounded-2xl border p-3 text-sm ${
                message.user === 'You' ? 'border-cyan-300/30 bg-cyan-400/15' : 'border-white/15 bg-white/10'
              }`}
            >
              <p className="mb-1 flex items-center justify-between gap-3 text-xs text-cloud/55">
                <span className={`font-semibold ${getUserStyle(message.user).nameClass}`}>{message.user}</span>
                <span>{message.time}</span>
              </p>
              <p className="text-cloud/90">{message.text}</p>
            </div>

            {message.user === 'You' ? (
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${getUserStyle(message.user).avatarClass}`}
                aria-hidden="true"
              >
                {getInitials(message.user)}
              </span>
            ) : null}
          </div>
        ))}
      </div>

      {showScrollToBottom ? (
        <button
          type="button"
          onClick={scrollToLatest}
          className="absolute bottom-[156px] right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-seafoam/40 bg-midnight/85 px-3 py-1.5 text-xs font-semibold text-seafoam shadow-[0_10px_20px_rgba(0,0,0,0.35)] backdrop-blur-sm transition hover:border-seafoam/70 hover:text-cloud"
          aria-label="Jump to latest messages"
        >
          Latest
          <DownArrowIcon />
        </button>
      ) : null}

      {reactionBursts.length ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-[102px] z-10 h-24">
          {reactionBursts.map((burst) => (
            <span
              key={burst.id}
              className={`reaction-burst ${burst.emoji === '❤' ? 'reaction-heart' : ''}`}
              style={{ left: `${burst.left}%` }}
            >
              {burst.emoji}
            </span>
          ))}
        </div>
      ) : null}

      <div className="min-h-8 px-4 py-1">
        {typingUsers.length ? (
          <div className="pointer-events-none inline-flex max-w-full items-center rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] text-cloud/75 backdrop-blur-sm">
            <span className="truncate font-medium text-cloud/85">{typingUsers[0]}</span>
            <span className="ml-1">{typingUsers.length > 1 ? 'and others are typing' : 'is typing'}</span>
            <span className="ml-1 inline-flex gap-0.5 align-middle">
              <span className="h-1 w-1 animate-pulse rounded-full bg-cloud/70 [animation-delay:0ms]" />
              <span className="h-1 w-1 animate-pulse rounded-full bg-cloud/70 [animation-delay:150ms]" />
              <span className="h-1 w-1 animate-pulse rounded-full bg-cloud/70 [animation-delay:300ms]" />
            </span>
          </div>
        ) : null}
      </div>

      <form onSubmit={handleSend} className="border-t border-white/10 p-3">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {['❤', '😂', '🔥', '👏'].map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => triggerReaction(emoji)}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-sm transition ${
                emoji === '❤'
                  ? 'border-red-400/40 bg-red-500/15 text-red-300 hover:border-red-300/70 hover:bg-red-500/25'
                  : 'border-white/20 bg-white/5 hover:border-white/35 hover:bg-white/10'
              }`}
              aria-label={`React with ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>
        <div className="relative">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Write a message..."
            className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 pr-12 text-sm text-cloud outline-none transition placeholder:text-cloud/50 focus:border-seafoam focus:ring-2 focus:ring-seafoam/30"
          />
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 border-0 bg-transparent p-0 text-seafoam shadow-none transition hover:scale-105 hover:text-cloud"
            aria-label="Send message"
          >
            <SendIcon />
          </button>
        </div>
      </form>
    </aside>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4Z" />
    </svg>
  );
}

function DownArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
