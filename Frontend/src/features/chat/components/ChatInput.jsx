import { useState } from 'react'

const ChatInput = ({ onSend, isLoading }) => {
    const [inputMessage, setInputMessage] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        const trimmed = inputMessage.trim()
        if (!trimmed || isLoading) return

        onSend(trimmed)
        setInputMessage('')
    }

    return (
        <div className="shrink-0 px-2 pt-3 sm:px-5">
            <form
                onSubmit={handleSubmit}
                className="relative flex w-full items-center gap-3 rounded-2xl border border-orange-500/20 bg-zinc-950 p-2 pl-4 shadow-xl shadow-orange-950/40 transition focus-within:border-orange-500/60 focus-within:ring-2 focus-within:ring-orange-500/20"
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
    )
}

export default ChatInput
