import React, { useState, useEffect, useContext, createContext } from 'react';

import { useEditMode } from '../../context/edit-mode-context';
import useMediaUrl from '../../hooks/use-media-url';
import useTextOverride from '../../hooks/use-text-override';
import { mediaKey, getOverride, setOverride, notifyMediaChanged } from '../../lib/media-db';
import EditableImage from '../editable-image';
import Player from '../player';

import {
    Container,
    Group,
    Title,
    SubTitle,
    Text,
    Feature,
    FeatureTitle,
    FeatureText,
    FeatureClose,
    Maturity,
    Content,
    Meta,
    Entities,
    Item,
    TitleInput,
    DescInput,
    UploadButton,
    UploadHint,
} from './styles/card';

const metadataMap = {
    'tiger-king': { year: 2020, seasons: 2 },
    'amanda-knox': { year: 2016, seasons: 1 },
    'citizenfour': { year: 2014, seasons: 1 },
    'super-size-me': { year: 2004, seasons: 1 },
    'man-on-wire': { year: 2008, seasons: 1 },
    'the-office': { year: 2005, seasons: 9 },
    'arrested-development': { year: 2003, seasons: 5 },
    'curb-your-enthusiasm': { year: 2000, seasons: 11 },
    'family-guy': { year: 1999, seasons: 21 },
    'south-park': { year: 1997, seasons: 26 },
    'peppa-pig': { year: 2004, seasons: 7 },
    'dora-the-explorer': { year: 2000, seasons: 8 },
    'paw-patrol': { year: 2013, seasons: 10 },
    'arthur': { year: 1996, seasons: 25 },
    'spongebob': { year: 1999, seasons: 13 },
    'making-a-murderer': { year: 2015, seasons: 2 },
    'long-shot': { year: 2017, seasons: 1 },
    'the-confession-killer': { year: 2019, seasons: 1 },
    'the-innocent-man': { year: 2018, seasons: 1 },
    'the-staircase': { year: 2004, seasons: 1 },
    'good-will-hunting': { year: 1997, seasons: 1 },
    'forrest-gump': { year: 1994, seasons: 1 },
    'juno': { year: 2007, seasons: 1 },
    'midnight-in-paris': { year: 2011, seasons: 1 },
    'school-of-rock': { year: 2003, seasons: 1 },
    'the-prestige': { year: 2006 },
    'fight-club': { year: 1999 },
    'kings-speech': { year: 2010 },
    'the-revenant': { year: 2015 },
    'the-social-network': { year: 2010 },
    'joker': { year: 2019 },
    'a-quiet-place': { year: 2018 },
    'black-swan': { year: 2010 },
    'nightcrawler': { year: 2014 },
    'the-silence-of-the-lambs': { year: 1991 },
    'hotel-transylvania': { year: 2012 },
    'despicable-me': { year: 2010 },
    'frozen': { year: 2013 },
    'spirited-away': { year: 2001 },
    'up': { year: 2009 },
    'shutter-island': { year: 2010 },
    'gone-girl': { year: 2014 },
    'prisoners': { year: 2013 },
    'seven': { year: 1995 },
    'zodiac': { year: 2007 },
    'a-star-is-born': { year: 2018 },
    'blue-valentine': { year: 2010 },
    'la-la-land': { year: 2016 },
    'the-notebook': { year: 2004 },
    'titanic': { year: 1997 }
};

export const FeatureContext = createContext();

export default function Card({ children, ...restProps }) {
    const [showFeature, setShowFeature] = useState(false);
    const [itemFeature, setItemFeature] = useState({});

    return (
        <FeatureContext.Provider value={{ showFeature, setShowFeature, itemFeature, setItemFeature }}>
            <Container {...restProps}>{children}</Container>
        </FeatureContext.Provider>
    );
}

Card.Group = function CardGroup({ children, ...restProps }) {
    return <Group {...restProps}>{children}</Group>;
};

Card.Title = function CardTitle({ children, ...restProps }) {
    return <Title {...restProps}>{children}</Title>;
};

Card.SubTitle = function CardSubTitle({ children, ...restProps }) {
    return <SubTitle {...restProps}>{children}</SubTitle>;
};

Card.Text = function CardText({ children, ...restProps }) {
    return <Text {...restProps}>{children}</Text>;
};

Card.Entities = function CardEntities({ children, ...restProps }) {
    return <Entities {...restProps}>{children}</Entities>;
};

Card.Meta = function CardMeta({ children, ...restProps }) {
    return <Meta {...restProps}>{children}</Meta>;
};

Card.Item = function CardItem({ item, children, ...restProps }) {
    const { setShowFeature, setItemFeature } = useContext(FeatureContext);

    return (
        <Item
            onClick={() => {
                setItemFeature(item);
                setShowFeature(true);
            }}
            {...restProps}
        >
            {children}
        </Item>
    );
};

// Poster image; editable in edit mode via EditableImage.
Card.Image = function CardImage({ slug, fallback, alt }) {
    return <EditableImage slug={slug} displayKind="poster-small" fallback={fallback} alt={alt} />;
};

// Netflix-style detail modal with a Play button (plays the uploaded video)
// and, in edit mode, a control to upload/replace that video.
Card.Feature = function CardFeature({ category, children, ...restProps }) {
    const { showFeature, itemFeature, setShowFeature } = useContext(FeatureContext);
    const { editMode } = useEditMode();

    const slug = itemFeature.slug;
    const largeSrc = useMediaUrl(
        slug ? mediaKey(slug, 'poster-large') : null,
        slug ? `/images/${category}/${itemFeature.genre}/${slug}/large.jpg` : undefined
    );
    const videoSrc = useMediaUrl(slug ? mediaKey(slug, 'video') : null, undefined);

    // Resolved (possibly overridden) title/description for view-mode display.
    const displayTitle = useTextOverride(slug ? mediaKey(slug, 'title') : null, itemFeature.title);
    const displayDescription = useTextOverride(
        slug ? mediaKey(slug, 'description') : null,
        itemFeature.description
    );

    // Editable drafts, seeded from the store whenever a new title opens.
    const [titleDraft, setTitleDraft] = useState('');
    const [descDraft, setDescDraft] = useState('');

    useEffect(() => {
        if (!slug) return undefined;
        let active = true;
        (async () => {
            const t = await getOverride(mediaKey(slug, 'title'));
            const d = await getOverride(mediaKey(slug, 'description'));
            if (!active) return;
            setTitleDraft(typeof t === 'string' ? t : itemFeature.title || '');
            setDescDraft(typeof d === 'string' ? d : itemFeature.description || '');
        })();
        return () => {
            active = false;
        };
    }, [slug, itemFeature.title, itemFeature.description]);

    function handleTitleChange(event) {
        const next = event.target.value;
        setTitleDraft(next);
        const key = mediaKey(slug, 'title');
        setOverride(key, next);
        notifyMediaChanged(key);
    }

    function handleDescChange(event) {
        const next = event.target.value;
        setDescDraft(next);
        const key = mediaKey(slug, 'description');
        setOverride(key, next);
        notifyMediaChanged(key);
    }

    async function handleVideo(event) {
        const file = event.target.files && event.target.files[0];
        event.target.value = '';
        if (!file || !slug) return;
        const key = mediaKey(slug, 'video');
        await setOverride(key, file);
        notifyMediaChanged(key);
    }

    async function handleImage(event) {
        const file = event.target.files && event.target.files[0];
        event.target.value = '';
        if (!file || !slug) return;
        for (const kind of ['poster-small', 'poster-large']) {
            const key = mediaKey(slug, kind);
            await setOverride(key, file);
            notifyMediaChanged(key);
        }
    }

    if (!showFeature) return null;

    return (
        <Feature {...restProps} src={largeSrc}>
            <Content>
                {editMode ? (
                    <TitleInput
                        value={titleDraft}
                        onChange={handleTitleChange}
                        placeholder="Title"
                        aria-label="Edit title"
                    />
                ) : (
                    <FeatureTitle>{displayTitle}</FeatureTitle>
                )}
                {editMode ? (
                    <DescInput
                        value={descDraft}
                        onChange={handleDescChange}
                        placeholder="Description"
                        aria-label="Edit description"
                    />
                ) : (
                    <FeatureText>{displayDescription}</FeatureText>
                )}
                <FeatureClose onClick={() => setShowFeature(false)}>
                    <img src="/images/icons/close.png" alt="Close" />
                </FeatureClose>

                <Group margin="30px 0" flexDirection="row" alignItems="center">
                    <FeatureText fontWeight="bold">
                        {(() => {
                            const isTvShow = category === 'series';
                            const typeLabel = isTvShow ? 'TV Show' : 'Movie';
                            const meta = metadataMap[slug] || {};
                            const year = meta.year || 2020;
                            const seasons = meta.seasons || 1;
                            const seasonsLabel = isTvShow ? ` • ${seasons} ${seasons === 1 ? 'Season' : 'Seasons'}` : '';
                            const getMaturityLabel = (maturity, isTv) => {
                                const n = Number(maturity);
                                if (isTv) {
                                    if (n >= 18) return 'TV-MA';
                                    if (n >= 12) return 'TV-14';
                                    return 'TV-Y7';
                                } else {
                                    if (n >= 15) return 'R';
                                    if (n >= 12) return 'PG-13';
                                    return 'PG';
                                }
                            };
                            const rating = getMaturityLabel(itemFeature.maturity, isTvShow);
                            return `${typeLabel} • ${year}${seasonsLabel} • ${rating}`;
                        })()}
                    </FeatureText>
                </Group>

                <Player>
                    <Player.Button canPlay={!!videoSrc} />
                    <Player.Video src={videoSrc} />
                </Player>

                {editMode && (
                    <>
                        <Group flexDirection="row" alignItems="center">
                            <UploadButton>
                                {videoSrc ? 'Replace video' : 'Upload video'}
                                <input type="file" accept="video/*" onChange={handleVideo} />
                            </UploadButton>
                            <UploadButton style={{ marginLeft: '12px' }}>
                                Replace image
                                <input type="file" accept="image/*" onChange={handleImage} />
                            </UploadButton>
                        </Group>
                        <UploadHint ok={videoSrc ? 1 : 0}>
                            {videoSrc
                                ? 'A video is attached to this title.'
                                : 'No video yet — upload one to make Play work.'}
                        </UploadHint>
                    </>
                )}

                {children}
            </Content>
        </Feature>
    );
};
