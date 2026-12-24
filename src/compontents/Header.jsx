import { useState } from 'react';
import './Header.css'
import { ChevronDown, Search } from 'lucide-react';

function Header() {

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedRegion, setSelectedRegion] = useState('');

    const regions = ['Africa', 'America', 'Asia', 'Europe', 'Oceania'];

    function handleRegionSelect(region) {
        setSelectedRegion(region);
        setIsDropdownOpen(false);
    }

    function handleDropdownClick() {
        setIsDropdownOpen(!isDropdownOpen);
    }

    function renderRegion(region) {
        return (
            <button
                type="button"
                key={region}
                onClick={handleRegionSelect.bind(null, region)}>
                {region}
            </button>
        );
    }

    return (
        <section className="header" >

            <div className="container">

                <div className="fields">

                    <div className="searchbax">
                        <Search size={16}
                            color="#808080"
                            strokeWidth={3} />
                        <input type="text" placeholder="Search for country.." className="search-type" />
                    </div>
                    <div className="filterbox">
                        <button
                            type="button"
                            className="dropdown-btn"
                            onClick={handleDropdownClick}
                            aria-expanded={isDropdownOpen}
                        >
                            {selectedRegion || 'Filter By Region'}
                            <ChevronDown
                                size={16}
                                color="#808080"
                                strokeWidth={3}
                                className={`icon-dropdown ${isDropdownOpen ? 'rotate' : ''}`}
                            />
                        </button>
                        {isDropdownOpen && (
                            <div className="filter-type">
                                {regions.map(renderRegion)}
                            </div>
                        )}
                    </div>


                </div>






            </div>



        </section>
    )
}

export default Header;
