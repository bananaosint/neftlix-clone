import React, { useContext, useState, useEffect } from 'react';
import Fuse from 'fuse.js';
import { Card, Header, Loading } from '../components';
import { FeatureContext } from '../components/card';
import Player, { PlayerContext } from '../components/player';
import useMediaUrl from '../hooks/use-media-url';
import useTextOverride from '../hooks/use-text-override';
import { mediaKey } from '../lib/media-db';
import { getRandomFeatured } from '../data/catalog';
import logo from '../logo.svg';

function truncate(str, n) {
    return str && str.length > n ? `${str.substr(0, n - 1)}…` : str;
}

// Maps the catalog's numeric maturity to a Netflix-style rating label.
function ratingLabel(maturity) {
    const n = Number(maturity);
    if (n >= 18) return 'TV-MA';
    if (n >= 15) return 'TV-14';
    if (n >= 12) return 'PG-13';
    return 'PG';
}

// Play button styled like Netflix's hero button, wired to the hero <Player>.
function HeroPlayButton({ canPlay }) {
    const { setShowPlayer } = useContext(PlayerContext);
    return (
        <Header.PlayButton
            onClick={() => canPlay && setShowPlayer(true)}
            style={canPlay ? undefined : { opacity: 0.6, cursor: 'not-allowed' }}
        >
            &#9654;&nbsp; Play
        </Header.PlayButton>
    );
}

// A single poster tile whose caption/tooltip reflect any edited title/description.
function GridItem({ item, category }) {
    const title = useTextOverride(mediaKey(item.slug, 'title'), item.title);
    const description = useTextOverride(mediaKey(item.slug, 'description'), item.description);
    return (
        <Card.Item item={item}>
            <Card.Image
                slug={item.slug}
                fallback={`/images/${category}/${item.genre}/${item.slug}/small.jpg`}
                alt={title}
            />
            <Card.Meta>
                <Card.SubTitle>{title}</Card.SubTitle>
                <Card.Text>{description}</Card.Text>
            </Card.Meta>
        </Card.Item>
    );
}

// "More Info" opens the same detail modal used by the grid, for the featured title.
function HeroMoreInfo({ item }) {
    const { setItemFeature, setShowFeature } = useContext(FeatureContext);
    return (
        <Header.MoreInfoButton
            onClick={() => {
                setItemFeature(item);
                setShowFeature(true);
            }}
        >
            &#9432;&nbsp; More Info
        </Header.MoreInfoButton>
    );
}

export function BrowseContainer({ slides }) {
    const [category, setCategory] = useState('films');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [slideRows, setSlideRows] = useState([]);
    // Random featured title, chosen once per page load and stable thereafter.
    const [featured] = useState(getRandomFeatured);

    const heroSrc = useMediaUrl(
        mediaKey(featured.slug, 'poster-large'),
        `/images/${featured.type}/${featured.genre}/${featured.slug}/large.jpg`
    );
    const heroVideo = useMediaUrl(mediaKey(featured.slug, 'video'), undefined);
    const heroTitle = useTextOverride(mediaKey(featured.slug, 'title'), featured.title);
    const heroDescription = useTextOverride(mediaKey(featured.slug, 'description'), featured.description);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1200);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const rows = slides[category] || [];

        if (searchTerm.length > 2) {
            const flat = rows.flatMap((row) => row.data);
            const fuse = new Fuse(flat, {
                keys: ['title', 'description', 'genre'],
                threshold: 0.3,
            });
            const results = fuse.search(searchTerm).map(({ item }) => item);
            setSlideRows(
                results.length ? [{ title: `Results for "${searchTerm}"`, data: results }] : []
            );
        } else {
            setSlideRows(rows);
        }
    }, [slides, category, searchTerm]);

    return (
        <>
            {loading ? <Loading src="1" /> : <Loading.ReleaseBody />}

            <Header src={heroSrc}>
                <Header.Frame>
                    <Header.Group>
                        <Header.Logo to="/" src={logo} alt="Netflix" />
                        <Header.TextLink
                            active={category === 'series' ? 'true' : 'false'}
                            onClick={() => setCategory('series')}
                        >
                            TV Shows
                        </Header.TextLink>
                        <Header.TextLink
                            active={category === 'films' ? 'true' : 'false'}
                            onClick={() => setCategory('films')}
                        >
                            Movies
                        </Header.TextLink>
                    </Header.Group>

                    <Header.Group>
                        <Header.Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                        <Header.Settings />
                    </Header.Group>
                </Header.Frame>

                <Card>
                    <Player>
                        <Header.Feature>
                            <Header.Tag label={featured.type === 'series' ? 'series' : 'Movie'} />
                            <Header.FeatureCallOut>{heroTitle}</Header.FeatureCallOut>
                            <Header.Top10 label={featured.type === 'series' ? 'Series' : 'Movies'} />
                            <Header.Text>{truncate(heroDescription, 150)}</Header.Text>
                            <Header.ButtonRow>
                                <HeroPlayButton canPlay={!!heroVideo} />
                                <HeroMoreInfo item={featured} />
                            </Header.ButtonRow>
                        </Header.Feature>
                        <Player.Video src={heroVideo} />
                    </Player>
                    <Header.Maturity>{ratingLabel(featured.maturity)}</Header.Maturity>
                    <Card.Feature category={featured.type} />
                </Card>
            </Header>

            <Card.Group>
                {slideRows.map((slideItem) => (
                    <Card key={`${category}-${slideItem.title}`}>
                        <Card.Title>{slideItem.title}</Card.Title>
                        <Card.Entities>
                            {slideItem.data.map((item) => (
                                <GridItem key={item.id} item={item} category={category} />
                            ))}
                        </Card.Entities>

                        <Card.Feature category={category} />
                    </Card>
                ))}
            </Card.Group>
        </>
    );
}
