import React from 'react';
import { BrowseContainer } from '../containers/browse';
import { series, films } from '../data/catalog';
import selectionFilter from '../utils/selection-filter';

export default function Browse() {
    const slides = selectionFilter({ series, films });
    return <BrowseContainer slides={slides} />;
}
