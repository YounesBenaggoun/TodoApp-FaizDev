
import { Trash } from "lucide-react";

type ListProps = {
    one?: string;
    two?: string;
};

function List({
    one = "defaut",
    two,
    three,
    fun,
    children
}) {

    fun()
    return (
        <li className="flex justify-between items-center gap-3 p-3">
            <label className="flex items-start gap-3 min-w-0 flex-1">
                <input
                    type="checkbox"
                    className="checkbox checkbox-primary checkbox-sm shrink-0"
                />

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0">
                    <span className="wrap-break-word">{three} --{'<'}-&gt; {two} ||| {one} Voir L'Assurance SAA Liste 2 pour la word Break and All And
                        Video For YouTube ------- {children}
                    </span>
                    <span className="badge badge-accent text-xs shrink-0">
                        Urgente
                    </span>
                </div>
            </label>

            <button
                type="button"
                className="btn btn-soft btn-error btn-sm shrink-0"
                aria-label="Supprimer la tâche"
            >
                <Trash className="w-4 h-4" />
            </button>
        </li>
    );
}

export default List;
