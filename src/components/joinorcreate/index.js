import { useContext, useEffect, useState } from "react"
import CreateSpace from "../createspace"
import Or from "../../elements/or"
import JoinSpace from "../joinspace"
import ClaimAlias from "../alias/ClaimAlias"
import { WebSocketContext } from "../../utils/websocket"
import { getOwnedAliases, switchAlias } from "../../utils/ownership"

function JoinOrCreate(){
    const [claiming, setClaiming] = useState(() => new URLSearchParams(window.location.search).has("claim"))
    const owned = getOwnedAliases().sort()
    const { joinRoom, createRoom } = useContext(WebSocketContext)

    // Scanned a throwaway room's QR code: faax.me/?join=ABCD
    useEffect(() => {
        const params = new URLSearchParams(window.location.search)
        const code = params.get("join")
        if (code) {
            window.history.replaceState(null, "", "/")
            joinRoom(code)
        } else if (params.has("claim")) {
            window.history.replaceState(null, "", "/?home=1")
        } else if (params.has("new")) {
            // from the share sheet: "New room"
            window.history.replaceState(null, "", "/")
            createRoom()
        }
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    if (claiming) {
        return (
            <div className="flex flex-col items-center justify-center py-6 w-full max-w-sm mx-auto">
                <ClaimAlias onCancel={() => setClaiming(false)} />
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center justify-center py-6 w-full max-w-sm mx-auto">
            {owned.length > 0 && (
                <div className="w-80 mb-5 text-left" aria-label="Your links">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">Your links</p>
                    <div className="flex flex-wrap gap-2">
                        {owned.map((a) => (
                            <button key={a} onClick={() => switchAlias(a)}
                                className="h-9 px-3.5 rounded-xl bg-[#1E1E1E] border border-[#2b2b2b] hover:border-[#4d63ff]/60 text-white text-[12px] font-semibold transition-colors">
                                @{a}
                            </button>
                        ))}
                    </div>
                </div>
            )}
            <CreateSpace />
            <Or />
            <JoinSpace />
            <button
                onClick={() => setClaiming(true)}
                className="mt-5 text-[12px] text-[#8e9bff] hover:text-white transition-colors"
            >
                {owned.length ? "Claim another link →" : "Claim your own link →"}
            </button>
        </div>
    )
}

export default JoinOrCreate
