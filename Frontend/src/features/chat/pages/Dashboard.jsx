import { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import { useChat } from '../hooks/useChat'
import { useDispatch } from 'react-redux'
import { setCurrentChatId } from '../chat.slice'


const Dashboard = () => {
    const dispatch = useDispatch();
    const chatHook = useChat();
    const authUser = useSelector((state) => state.auth.user)
    const user = authUser

    const chats = useSelector((state) => state.chat.chats);
    const activeChatId = useSelector((state) => state.chat.currentChatId);
    const isLoading = useSelector((state) => state.chat.isLoading);

    const [inputMessage, setInputMessage] = useState('')
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)


    const messagesContainerRef = useRef(null)

    const activeChat = Object.values(chats || {}).find((item) => item.id === activeChatId) || null
    const activeMessages = activeChat?.messages ?? []

    useEffect(() => {
        const container = messagesContainerRef.current
        if (!container) return
        container.scrollTo({
            top: container.scrollHeight,
            behavior: 'smooth',
        })
    }, [activeChatId, activeMessages.length, isLoading])

    const handleSelectChat = (chatId) => {
        dispatch(setCurrentChatId(chatId));
        setIsSidebarOpen(false)
    }

    const handleNewChat = () => {
        dispatch(setCurrentChatId(null))
        setIsSidebarOpen(false)
    }

    const handleSendMessage = (e) => {
        e.preventDefault()
        const trimmed = inputMessage.trim()
        if (!trimmed) return

        chatHook.handleSendMessage({message: trimmed, chatId: activeChatId });

        setInputMessage('')
    }

    return (
        <main className="relative flex h-dvh w-full overflow-hidden bg-gradient-to-br from-[#070709] via-[#140b06] to-[#261105] p-3 text-zinc-100 md:gap-4 md:p-5">
            {/* Ambient dark-orange background glows contained so they never expand scrollHeight */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-orange-600/15 blur-3xl" />
                <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-amber-600/10 blur-3xl" />
            </div>

            {/* Mobile drawer backdrop */}
            {isSidebarOpen && (
                <div
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 z-20 bg-black/60 backdrop-blur-xs md:hidden"
                />
            )}

            {/* Left Sidebar */}
            <aside
                className={`fixed inset-y-3 left-3 z-30 flex w-72 shrink-0 flex-col rounded-2xl border border-orange-500/20 bg-zinc-950/90 p-5 shadow-2xl shadow-orange-950/50 backdrop-blur-xl transition-transform duration-200 md:static md:inset-auto md:z-10 md:h-full md:min-h-0 md:translate-x-0 md:bg-zinc-950/75 ${
                    isSidebarOpen ? 'translate-x-0' : '-translate-x-[110%]'
                }`}
            >
                <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

                <div className="flex shrink-0 items-center justify-between">
                    <h1 className="bg-gradient-to-r from-zinc-100 via-orange-100 to-orange-400 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
                        Plexy
                    </h1>
                    <button
                        type="button"
                        onClick={handleNewChat}
                        className="cursor-pointer rounded-xl border border-orange-500/25 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-orange-300 transition hover:border-orange-500/50 hover:bg-orange-500/10 focus:ring-2 focus:ring-orange-500/30 focus:outline-none"
                    >
                        + New Chat
                    </button>
                </div>

                <nav
                    aria-label="Chat history"
                    className="mt-6 min-h-0 flex-1 space-y-2.5 overflow-y-auto pr-1"
                >
                    {Object.values(chats || {}).map((item) => {
                        const isActive = item.id === activeChatId
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => handleSelectChat(item.id)}
                                className={`w-full cursor-pointer truncate rounded-xl border px-4 py-2.5 text-left text-sm transition outline-none ${
                                    isActive
                                        ? 'border-orange-500/50 bg-orange-500/10 font-medium text-orange-100 shadow-md shadow-orange-950/40'
                                        : 'border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-orange-500/30 hover:bg-zinc-900 hover:text-zinc-100'
                                }`}
                            >
                                {item.title}
                            </button>
                        )
                    })}
                </nav>

                <div className="mt-4 flex shrink-0 items-center gap-3 rounded-xl border border-zinc-800/90 bg-zinc-900/70 px-3 py-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-600 to-amber-600 text-xs font-bold text-white uppercase">
                        {(user.username || user.email || 'U').slice(0, 1)}
                    </div>
                    <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-zinc-200">
                            {user.username || 'Account'}
                        </p>
                        {user.email && (
                            <p className="truncate text-[11px] text-zinc-400">
                                {user.email}
                            </p>
                        )}
                    </div>
                </div>
            </aside>

            {/* Right Main Chat Area */}
            <section className="relative z-10 flex h-full min-h-0 min-w-0 flex-1 flex-col">
                {/* Mobile Top Header */}
                <header className="mb-3 flex shrink-0 items-center justify-between rounded-2xl border border-orange-500/20 bg-zinc-950/75 px-4 py-3 backdrop-blur-xl md:hidden">
                    <button
                        type="button"
                        onClick={() => setIsSidebarOpen(true)}
                        aria-label="Open chat list"
                        className="cursor-pointer rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-orange-500/40"
                    >
                        Chats
                    </button>
                    <span className="bg-gradient-to-r from-zinc-100 via-orange-100 to-orange-400 bg-clip-text text-lg font-bold tracking-tight text-transparent">
                        Plexy
                    </span>
                    <button
                        type="button"
                        onClick={handleNewChat}
                        className="cursor-pointer rounded-lg border border-orange-500/25 bg-zinc-900/80 px-2.5 py-1.5 text-xs font-medium text-orange-300"
                    >
                        + New
                    </button>
                </header>

                {/* Messages Feed */}
                <div
                    ref={messagesContainerRef}
                    className="min-h-0 flex-1 overflow-y-auto px-2 py-3 sm:px-6 md:py-6"
                >
                    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
                        {activeMessages.length === 0 && !isLoading ? (
                            <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
                                <div className="relative max-w-md rounded-2xl border border-orange-500/20 bg-zinc-950/75 px-8 py-7 shadow-2xl shadow-orange-950/50 backdrop-blur-xl">
                                    <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />
                                    <h2 className="bg-gradient-to-r from-zinc-100 via-orange-100 to-orange-400 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
                                        Start a conversation
                                    </h2>
                                    <p className="mt-2 text-sm text-zinc-400">
                                        Type a message below to begin chatting with Plexy.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            activeMessages.map((msg, index) =>
                                msg.role === 'user' ? (
                                    <div key={msg._id || msg.id || index} className="flex justify-end">
                                        <div className="max-w-[82%] rounded-2xl border border-orange-500/30 bg-gradient-to-br from-orange-600/25 via-orange-500/15 to-amber-600/15 px-5 py-3.5 text-sm leading-relaxed whitespace-pre-wrap text-zinc-100 shadow-lg shadow-orange-950/30 backdrop-blur-xl sm:max-w-[65%]">
                                            {msg.content}
                                        </div>
                                    </div>
                                ) : (
                                    <div key={msg._id || msg.id || index} className="flex justify-start">
                                        <div className="relative w-full max-w-[92%] rounded-2xl border border-orange-500/20 bg-zinc-950/75 px-6 py-5 text-sm leading-relaxed whitespace-pre-wrap text-zinc-200 shadow-2xl shadow-orange-950/50 backdrop-blur-xl sm:max-w-[78%]">
                                            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
                                            {msg.content}
                                        </div>
                                    </div>
                                )
                            )
                        )}
                        {isLoading && (
                            <div
                                role="status"
                                aria-live="polite"
                                className="flex justify-start"
                            >
                                <div className="relative w-full max-w-[92%] rounded-2xl border border-orange-500/25 bg-zinc-950/75 px-6 py-5 shadow-2xl shadow-orange-950/50 backdrop-blur-xl sm:max-w-[78%]">
                                    <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />
                                    <div className="flex items-center gap-3">
                                        <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-orange-500/25 border-t-orange-400" />
                                        <span className="bg-gradient-to-r from-zinc-100 via-orange-100 to-orange-400 bg-clip-text text-sm font-medium text-transparent">
                                            Plexy is thinking
                                        </span>
                                        <span className="flex items-center gap-1 pt-0.5" aria-hidden="true">
                                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange-400 [animation-delay:-0.3s]" />
                                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange-300 [animation-delay:-0.15s]" />
                                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-amber-300" />
                                        </span>
                                    </div>
                                    <div className="mt-4 space-y-2.5" aria-hidden="true">
                                        <div className="h-2.5 w-full animate-pulse rounded-full bg-gradient-to-r from-zinc-800/90 via-orange-500/15 to-zinc-800/90" />
                                        <div className="h-2.5 w-4/5 animate-pulse rounded-full bg-gradient-to-r from-zinc-800/80 via-orange-500/10 to-zinc-800/80 [animation-delay:150ms]" />
                                        <div className="h-2.5 w-3/5 animate-pulse rounded-full bg-gradient-to-r from-zinc-800/70 via-amber-500/10 to-zinc-800/70 [animation-delay:300ms]" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Message Input Bar */}
                <div className="shrink-0 pt-3">
                    <form
                        onSubmit={handleSendMessage}
                        className="relative mx-auto flex w-full max-w-4xl items-center gap-3 rounded-2xl border border-orange-500/20 bg-zinc-950/80 p-2 pl-4 shadow-2xl shadow-orange-950/50 backdrop-blur-xl transition focus-within:border-orange-500/60 focus-within:ring-2 focus-within:ring-orange-500/20"
                    >
                        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
                        <input
                            type="text"
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            placeholder="Input message"
                            aria-label="Input message"
                            className="w-full bg-transparent py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none"
                        />
                        <button
                            type="submit"
                            disabled={!inputMessage.trim() || isLoading}
                            className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-950/50 transition hover:from-orange-500 hover:via-orange-400 hover:to-amber-500 focus:ring-2 focus:ring-orange-500/50 focus:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isLoading && (
                                <span
                                    aria-hidden="true"
                                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                                />
                            )}
                            <span>{isLoading ? 'Sending' : 'Send'}</span>
                        </button>
                    </form>
                </div>
            </section>
        </main>
    )
}

export default Dashboard
