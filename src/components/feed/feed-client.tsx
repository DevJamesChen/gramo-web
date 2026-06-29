"use client";

import { useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { Emoji } from "@/components/emoji";
import {
  feedPosts,
  stories,
  suggested,
  avatarColor,
  type FeedPost,
  type PostType,
} from "@/lib/feed-data";
import { profile } from "@/lib/tracker-data";

const REACTIONS = ["🔥", "💪", "👏", "🎉", "🙌"];

const MEDIA_BG: Record<PostType, string> = {
  achievement:
    "linear-gradient(135deg, color-mix(in oklch, var(--brand) 24%, transparent), transparent 72%)",
  milestone: "linear-gradient(135deg, oklch(0.82 0.13 55 / 0.32), transparent 72%)",
  meal: "linear-gradient(135deg, oklch(0.72 0.13 165 / 0.2), transparent 72%)",
  update: "transparent",
};

function Avatar({
  initials,
  color,
  className,
}: {
  initials: string;
  color: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white",
        className ?? "size-10 text-sm",
      )}
      style={{ backgroundColor: color }}
    >
      {initials}
    </span>
  );
}

function StoriesRow({ onAdd }: { onAdd: () => void }) {
  const userColor = avatarColor(profile.name);
  return (
    <div className="-mx-1 flex gap-4 overflow-x-auto px-1 pb-1">
      <button
        type="button"
        onClick={onAdd}
        className="flex w-16 shrink-0 flex-col items-center gap-1.5"
      >
        <span className="relative grid size-16 place-items-center rounded-full border-2 border-dashed border-input">
          <Avatar initials={profile.initials} color={userColor} className="size-[52px] text-sm" />
          <span className="absolute -bottom-0.5 -right-0.5 grid size-5 place-items-center rounded-full bg-primary text-[10px] text-primary-foreground ring-2 ring-card">
            <Emoji symbol="➕" className="text-[8px]" />
          </span>
        </span>
        <span className="text-[11px] font-medium text-foreground">Your story</span>
      </button>

      {stories.map((s) => (
        <div key={s.name} className="flex w-16 shrink-0 flex-col items-center gap-1.5">
          <span className="rounded-full bg-gradient-to-tr from-brand via-amber-400 to-rose-500 p-[2.5px]">
            <span className="block rounded-full bg-card p-[2.5px]">
              <Avatar initials={s.initials} color={s.color} className="size-[50px] text-sm" />
            </span>
          </span>
          <span className="flex w-full items-center justify-center gap-1 truncate text-[11px] text-muted-foreground">
            {s.live ? <span className="size-1.5 shrink-0 rounded-full bg-rose-500" /> : null}
            {s.name}
          </span>
        </div>
      ))}
    </div>
  );
}

function Composer({
  composerRef,
  onShare,
}: {
  composerRef: React.RefObject<HTMLTextAreaElement | null>;
  onShare: (text: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const userColor = avatarColor(profile.name);

  const actions = [
    { emoji: "📷", label: "Photo", prefill: "📷 Today's plate: " },
    { emoji: "🏅", label: "Win", prefill: "Just hit " },
    { emoji: "📊", label: "Progress", prefill: "This week I " },
  ];

  function share() {
    const text = draft.trim();
    if (!text) return;
    onShare(text);
    setDraft("");
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-4">
      <div className="flex items-start gap-3">
        <Avatar initials={profile.initials} color={userColor} className="size-11 text-sm" />
        <div className="min-w-0 flex-1">
          <textarea
            ref={composerRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={2}
            placeholder="Share a win from today..."
            className="w-full resize-none rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-1 focus-visible:ring-foreground"
          />
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {actions.map((a) => (
              <button
                key={a.label}
                type="button"
                onClick={() => {
                  setDraft((d) => (d ? d : a.prefill));
                  composerRef.current?.focus();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground transition hover:border-foreground/30 hover:text-foreground active:scale-95"
              >
                <Emoji symbol={a.emoji} className="text-xs" />
                {a.label}
              </button>
            ))}
            <button
              type="button"
              onClick={share}
              disabled={!draft.trim()}
              className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:brightness-95 active:scale-[0.98] disabled:opacity-50"
            >
              <Emoji symbol="📤" className="text-xs" />
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PostMedia({
  post,
  onDoubleLike,
  burst,
}: {
  post: FeedPost;
  onDoubleLike: () => void;
  burst: boolean;
}) {
  return (
    <div
      onDoubleClick={onDoubleLike}
      className="relative mt-3 flex h-52 select-none items-center justify-center overflow-hidden rounded-2xl border border-border"
      style={{ background: MEDIA_BG[post.type] }}
    >
      {post.badge ? (
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
          <Emoji symbol="🏅" className="text-xs" />
          {post.badge}
        </span>
      ) : null}

      <div className="flex flex-col items-center text-center">
        <Emoji symbol={post.emoji ?? "🍽️"} className="text-5xl" />
        {post.stat ? (
          <>
            <div className="mt-2 text-4xl font-bold tracking-tight text-foreground">
              {post.stat}
            </div>
            <div className="text-sm text-muted-foreground">{post.statLabel}</div>
          </>
        ) : null}
        {post.mealName ? (
          <>
            <div className="mt-2 max-w-[14rem] text-base font-semibold text-foreground">
              {post.mealName}
            </div>
            {post.macros ? (
              <div className="mt-2 flex items-center gap-1.5">
                {[
                  { k: "P", v: post.macros.p, c: "var(--chart-1)" },
                  { k: "C", v: post.macros.c, c: "var(--chart-2)" },
                  { k: "F", v: post.macros.f, c: "var(--chart-3)" },
                ].map((m) => (
                  <span
                    key={m.k}
                    className="inline-flex items-center gap-1 rounded-full bg-card/80 px-2 py-0.5 text-xs font-medium text-foreground shadow-sm"
                  >
                    <span style={{ color: m.c }}>{m.k}</span>
                    {m.v}g
                  </span>
                ))}
              </div>
            ) : null}
          </>
        ) : null}
      </div>

      {burst ? (
        <span className="animate-burst pointer-events-none absolute text-7xl">🔥</span>
      ) : null}
    </div>
  );
}

function Post({ post }: { post: FeedPost }) {
  const [reaction, setReaction] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [burst, setBurst] = useState(false);
  const [commentCount, setCommentCount] = useState(post.comments);
  const [myComment, setMyComment] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");
  const commentRef = useRef<HTMLInputElement>(null);
  const burstTimer = useRef<number | undefined>(undefined);

  const baseTotal = post.reactions.reduce((s, r) => s + r.count, 0);
  const total = baseTotal + (reaction ? 1 : 0);
  const emojiSet = [
    ...new Set([...post.reactions.map((r) => r.emoji), ...(reaction ? [reaction] : [])]),
  ].slice(0, 3);

  function react(e: string) {
    setReaction((cur) => (cur === e ? null : e));
  }

  function doubleLike() {
    if (!reaction) setReaction("🔥");
    setBurst(true);
    if (burstTimer.current) clearTimeout(burstTimer.current);
    burstTimer.current = window.setTimeout(() => setBurst(false), 700);
  }

  function postComment() {
    const text = commentText.trim();
    if (!text) return;
    setMyComment(text);
    setCommentCount((c) => c + 1);
    setCommentText("");
  }

  return (
    <article className="animate-entry rounded-3xl border border-border bg-card p-4 sm:p-5">
      {/* header */}
      <div className="flex items-center gap-3">
        <Avatar initials={post.initials} color={post.color} className="size-11 text-sm" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 text-sm">
            <span className="font-semibold text-foreground">{post.name}</span>
            {post.verified ? <Emoji symbol="✅" className="text-[11px]" /> : null}
            <span className="text-muted-foreground">· {post.time}</span>
          </div>
          <div className="text-xs text-muted-foreground">{post.handle}</div>
        </div>
        <button
          type="button"
          aria-label="More"
          className="rounded-full px-1.5 text-muted-foreground transition-colors hover:text-foreground"
        >
          <Emoji symbol="···" className="text-base" />
        </button>
      </div>

      {/* caption */}
      <p className="mt-3 text-sm leading-relaxed text-foreground">{post.text}</p>

      {/* media */}
      {post.type !== "update" ? (
        <PostMedia post={post} onDoubleLike={doubleLike} burst={burst} />
      ) : null}

      {/* reactions summary */}
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span className="flex -space-x-1.5">
            {emojiSet.map((e) => (
              <span
                key={e}
                className="grid size-5 place-items-center rounded-full bg-secondary text-[10px] ring-2 ring-card"
              >
                {e}
              </span>
            ))}
          </span>
          <span>
            Liked by{" "}
            <span className="font-medium text-foreground">{post.likedBy[0]}</span> and{" "}
            {total - 1} others
          </span>
        </div>
      </div>

      {/* engagement bar */}
      <div className="mt-2 flex items-center gap-1 border-t border-border pt-2">
        <div className="group relative">
          <button
            type="button"
            onClick={() => react("🔥")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition active:scale-95",
              reaction
                ? "bg-brand/15 text-brand-strong"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Emoji symbol={reaction ?? "🔥"} className="text-sm" />
            React
          </button>
          {/* hover picker */}
          <div className="pointer-events-none absolute bottom-full left-0 z-10 mb-1.5 flex translate-y-1 gap-0.5 rounded-full border border-border bg-popover p-1 opacity-0 shadow-md transition-all group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
            {REACTIONS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => react(e)}
                className="grid size-8 place-items-center rounded-full text-lg transition-transform hover:scale-125"
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => commentRef.current?.focus()}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground active:scale-95"
        >
          <Emoji symbol="💬" className="text-sm" />
          {commentCount}
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground active:scale-95"
        >
          <Emoji symbol="📤" className="text-sm" />
          Share
        </button>
        <button
          type="button"
          onClick={() => setSaved((v) => !v)}
          aria-label="Save"
          className={cn(
            "ml-auto inline-flex size-8 items-center justify-center rounded-full transition active:scale-90",
            saved ? "text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          <Emoji symbol={saved ? "🔖" : "🏷️"} className="text-sm" />
        </button>
      </div>

      {/* comments */}
      <div className="mt-2 flex flex-col gap-1.5">
        {commentCount > 0 ? (
          <button
            type="button"
            className="self-start text-xs text-muted-foreground hover:text-foreground"
          >
            View all {commentCount} comments
          </button>
        ) : null}
        {post.topComment ? (
          <p className="text-sm text-foreground">
            <span className="font-semibold">{post.topComment.name}</span>{" "}
            {post.topComment.text}
          </p>
        ) : null}
        {myComment ? (
          <p className="text-sm text-foreground">
            <span className="font-semibold">You</span> {myComment}
          </p>
        ) : null}

        <div className="mt-1 flex items-center gap-2">
          <Avatar
            initials={profile.initials}
            color={avatarColor(profile.name)}
            className="size-7 text-[11px]"
          />
          <input
            ref={commentRef}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") postComment();
            }}
            placeholder="Add a comment..."
            className="h-9 flex-1 rounded-full border border-input bg-background px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-1 focus-visible:ring-foreground"
          />
          <button
            type="button"
            onClick={postComment}
            disabled={!commentText.trim()}
            className="text-sm font-semibold text-brand-strong transition-opacity hover:opacity-80 disabled:opacity-40"
          >
            Post
          </button>
        </div>
      </div>
    </article>
  );
}

function SuggestedCard() {
  const [followed, setFollowed] = useState<Record<string, boolean>>({});
  return (
    <div className="rounded-3xl border border-border bg-card p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">Suggested for you</h2>
        <button type="button" className="text-xs font-medium text-muted-foreground hover:text-foreground">
          See all
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {suggested.map((s) => {
          const isFollowing = followed[s.handle];
          return (
            <div key={s.handle} className="flex items-center gap-3">
              <Avatar initials={s.initials} color={s.color} className="size-10 text-sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">{s.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {s.handle} · {s.mutual} mutual
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFollowed((f) => ({ ...f, [s.handle]: !f[s.handle] }))}
                className={cn(
                  "h-8 shrink-0 rounded-full px-4 text-xs font-semibold transition active:scale-95",
                  isFollowing
                    ? "border border-border text-foreground hover:bg-muted"
                    : "bg-primary text-primary-foreground hover:brightness-95",
                )}
              >
                {isFollowing ? "Following" : "Follow"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FeedClient() {
  const [posts, setPosts] = useState<FeedPost[]>(feedPosts);
  const idRef = useRef(0);
  const composerRef = useRef<HTMLTextAreaElement>(null);

  function share(text: string) {
    idRef.current += 1;
    setPosts((prev) => [
      {
        id: `me-${idRef.current}`,
        name: profile.name,
        initials: profile.initials,
        color: avatarColor(profile.name),
        handle: "@you",
        time: "now",
        type: "update",
        text,
        likes: 0,
        likedBy: ["you"],
        reactions: [],
        comments: 0,
      },
      ...prev,
    ]);
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
      <div className="animate-rise">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Community</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          See what your friends are hitting and cheer them on.
        </p>
      </div>

      <div className="animate-rise rounded-3xl border border-border bg-card p-4">
        <StoriesRow onAdd={() => composerRef.current?.focus()} />
      </div>

      <Composer composerRef={composerRef} onShare={share} />

      <div className="flex flex-col gap-5">
        {posts.map((post, i) => (
          <div key={post.id}>
            <Post post={post} />
            {i === 1 ? <div className="mt-5"><SuggestedCard /></div> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
