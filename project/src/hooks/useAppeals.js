import { useState, useEffect } from "react";

export const useAppeals = () => {
    const [appeals, setAppeals] = useState([]);
    const [filteredAppeals, setFilteredAppeals] = useState([]);
    const [statusFilter, setStatusFilter] = useState('Все');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemPerPage = 10;

    useEffect(() => {
        fetch('/data.json')
            .then(res => res.json())
            .then(data => setAppeals(data))
            .catch(err => console.error('Ошибка загрузки данных:', err));
    }, []);

    useEffect(() => {
        let filtered = appeals;

        if (statusFilter !== 'Все') {
            filtered = filtered.filter(item => item.status === statusFilter);
        }

        if(searchQuery){
            filtered = filtered.filter(item => 
                item.category.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredAppeals(filtered);
        setCurrentPage(1);
    },[appeals, statusFilter, searchQuery]);

    const totalPages = Math.ceil(filteredAppeals.length / itemPerPage);
    const startIndex = (currentPage - 1) * itemPerPage;
    const paginatedAppeals = filteredAppeals.slice(startIndex, startIndex + itemPerPage);

    return {
        appeals: paginatedAppeals,
        allFilteredAppeals: filteredAppeals,
        statusFilter,
        setStatusFilter,
        searchQuery,
        setSearchQuery,
        currentPage,
        setCurrentPage,
        totalPages,
        totalItems: filteredAppeals.length
    };
};
