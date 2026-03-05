type Props = {
    hasSave: boolean;
    onContinue: () => void;
    onNewGame: () => void;
};

export const HomeScreen = ({ hasSave, onContinue, onNewGame }: Props) => {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
            <div className="mx-auto max-w-xl space-y-4">
                <h1 className="text-3xl font-bold">Name That Players</h1>

                <div className="rounded-2x1 bg-slate-900/60 p-4 space-y-3">
                    {hasSave && (
                        <button onClick={onContinue} className="w-full rounded bg-blue-600 hover:bg-blue-700 px-4 py-2 text-lg">
                            Continue
                        </button>
                    )}

                    <button onClick={onNewGame} className="w-full rounded-xl bg-slate-800 px-4 py-3 font-semibold hover:bg-slate-700">
                        New Game
                    </button>
                </div>
            </div>
        </div>
    );
}
