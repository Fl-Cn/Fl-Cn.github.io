import "./CardShell.css";

export default function CardShell({ title, subtitle, meta, children , className = ""}) {
    return (
        <div className={`card-shell ${className}`}>

            <div className="card-shell-header">
                <div>
                    <h3 className="card-shell-title">{title}</h3>
                    {subtitle && (
                        <p className="card-shell-subtitle">{subtitle}</p>
                    )}
                </div>

                {meta && (
                    <span className="card-shell-meta">{meta}</span>
                )}
            </div>

            <div className="card-shell-body">
                {children}
            </div>

        </div>
    );
}