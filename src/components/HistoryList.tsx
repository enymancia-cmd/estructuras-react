import type { HistoryEntry } from "../interfaces/HistoryEntry";

interface Props {
    historial: HistoryEntry[];
}

export default function HistoryList({ historial }: Props) {

    return (
        <div>
            <h3>Historial</h3>

            {
                historial.length === 0 ? (

                    <p>Sin operaciones aún</p>

                ) : (

                    <ul>
                        {
                            historial
                                .slice()
                                .reverse()
                                .map((operacion, index) => (
                                    <li key={index}>
                                        {operacion.expression} = {operacion.result}
                                    </li>
                                ))
                        }
                    </ul>

                )
            }

        </div>
    );
}