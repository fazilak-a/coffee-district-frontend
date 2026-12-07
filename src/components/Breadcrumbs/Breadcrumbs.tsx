import { Link } from "react-router-dom";
import "./Breadcrumbs.css";



    interface BreadcrumbItem {
        label: string;
        path?: string;
    }


    interface BreadcrumbsProps {
        items: BreadcrumbItem[];
    }


    function Breadcrumbs({ items }: BreadcrumbsProps) {
        return (

            <nav className="breadcrumb" aria-label="Breadcrumb">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;


                    return (
                        <span key={item.label} className="breadcrumb-segment">
                            {item.path && !isLast ? (
                                <Link to={item.path}>{item.label}</Link>
                            ) : (
                                <span className="current">{item.label}</span>
                            )}

                            {!isLast && <span className="separator">›</span>}
                        </span>
                    );
                })}
            </nav>
        );
    }

export default Breadcrumbs;