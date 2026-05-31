import { useState, useEffect } from "react";
import axios from "axios";

function Gallery() {
    const [hits, setHits] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize] = useState(10);
    const [currentKeyword, setCurrentKeyword] = useState("");
    let totalPages = 0;
    const [pages, setProducts] = useState([]);

    const getHits = () => {
        const url = `https://pixabay.com/api/?key=55760994-9cb73cb67a8fe6ef17d9eeab3&q=${currentKeyword}&page=${currentPage}&per_page=${pageSize}`;
        axios.get(url).then(response => {
            console.log(response.data.hits);
            setHits(response.data.hits);
            totalPages = (Math.ceil(response.data.totalHits % pageSize) == 0) ?
                Math.ceil(response.data.totalHits / pageSize) : Math.ceil(response.data.totalHits / pageSize) + 1;
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        }).catch(error => {
            console.log(error);
        });
    };

    useEffect(() => {
        console.log("Gallery component mounted");
    }, []);

    const handleKeywordChange = (event) => {
        setCurrentKeyword(event.target.value);
    };

    const chercher = (event) => {
        event.preventDefault();
        setCurrentPage(1);
        getHits();
    };

    const goToPage = (index) => {
        setCurrentPage(index);
        getHits();
    };

    return (
        <div>
            <form onSubmit={chercher}>
                <div className="row m-2 p-2">
                    <div className="col">
                        <input type="text" value={currentKeyword}
                            onChange={handleKeywordChange}
                            className="form-control"
                            placeholder="Le nom de la ville ..." />
                    </div>
                    <div className="col-auto">
                        <button className="btn btn-success" type="submit">Chercher</button>
                    </div>
                </div>
            </form>

            <div className="row">
                {hits.map(hit => (
                    <div className="col-md-4" key={hit.id}>
                        <div className="card">
                            <div className="card-header">{hit.tags.split(",")[0]}{hit.webformatWidth}x{hit.webformatHeight}</div>
                            <div className="card-body">
                                <img className="card-img" height={200} width={200} src={hit.webformatURL} alt={hit.tags} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div>
                <ul className="nav nav-pills">
                    {pages.map((item, index) => (
                        <li>
                            <a className="btn btn-link" onClick={() => goToPage(index)}>{item}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Gallery;