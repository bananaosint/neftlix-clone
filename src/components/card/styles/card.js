import styled from 'styled-components/macro';

export const Title = styled.p`
    font-size: 24px;
    color: #e5e5e5;
    font-weight: bold;
    margin-left: 56px;
    margin-right: 56px;
    margin-top: 0;
`;

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    margin-bottom: 50px;

    > ${Title} {
        @media (max-width: 1000px) {
        margin-left: 30px;
        }
    }

    &:last-of-type {
        margin-bottom: 0;
    }
`;

export const Group = styled.div`
    display: flex;
    flex-direction: ${({ flexDirection }) => (flexDirection === 'row' ? 'row' : 'column')};
    ${({ alignItems }) => alignItems && `align-items: ${alignItems}`};
    ${({ margin }) => margin && `margin: ${margin}`};
    padding-bottom: 75px;

    > ${Container}:first-of-type {
        @media (min-width: 1100px) {
        margin-top: 0px;
        }
    }
`;

export const SubTitle = styled.p`
    font-size: 13px;
    color: #fff;
    font-weight: bold;
    margin-top: 0;
    margin-bottom: 0;
    user-select: none;
`;

export const Text = styled.p`
    margin-top: 5px;
    font-size: 10px;
    color: #fff;
    margin-bottom: 0;
    user-select: none;
    display: none;
    line-height: normal;
`;

export const Entities = styled.div`
    display: flex;
    flex-direction: row;
`;

export const Meta = styled.div`
    display: none;
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 10px;
    box-sizing: border-box;
    max-width: 305px;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0));
`;

export const Image = styled.img`
    border: 0;
    width: 100%;
    max-width: 305px;
    cursor: pointer;
    height: auto;
    padding: 0;
    margin: 0;
`;

export const Item = styled.div`
    display: flex;
    flex-direction: column;
    margin-right: 5px;
    position: relative;
    cursor: pointer;
    transition: transform 0.2s;

    &:hover {
        transform: scale(1.3);
        z-index: 99;
    }

    &:hover ${Meta} {
        display: block;
        z-index: 100;
    }

    @media (min-width: 1200px) {
        &:hover ${Text} {
        display: block;
        }
    }

    &:first-of-type {
        margin-left: 56px;
        @media (max-width: 1000px) {
        margin-left: 30px;
        }
    }

    &:last-of-type {
        margin-right: 56px;
        @media (max-width: 1000px) {
        margin-right: 30px;
        }
    }
`;

export const FeatureText = styled.p`
    font-size: 18px;
    color: white;
    font-weight: ${({ fontWeight }) => (fontWeight === 'bold' ? 'bold' : 'normal')};
    margin: 0;
    @media (max-width: 600px) {
        line-height: 22px;
    }
`;

export const Feature = styled.div`
    display: flex;
    flex-direction: row;
    background: url(${({ src }) => src});
    background-size: contain;
    position: relative;
    height: 360px;
    background-position-x: right;
    background-repeat: no-repeat;
    background-color: black;

    @media (max-width: 1000px) {
        height: auto;
        background-size: auto;
        ${Title} {
        font-size: 20px;
        line-height: 20px;
        margin-bottom: 10px;
        }
        ${FeatureText} {
        font-size: 14px;
        }
    }
`;

export const FeatureTitle = styled(Title)`
    margin-left: 0;
    font-size: 48px;
    color: #fff;
    margin-bottom: 20px;

    @media (max-width: 1000px) {
        font-size: 32px;
    }
`;

export const FeatureClose = styled.button`
    color: white;
    position: absolute;
    right: 20px;
    top: 20px;
    cursor: pointer;
    background-color: transparent;
    border: 0;

    img {
        filter: brightness(0) invert(1);
        width: 24px;
    }
`;

export const Content = styled.div`
    margin: 56px;
    max-width: 500px;
    line-height: normal;
    padding: 50px;

    @media (max-width: 1000px) {
        margin: 30px;
        max-width: none;
        padding: 30px;
    }
`;

export const TitleInput = styled.input`
    font-size: 24px;
    font-weight: bold;
    color: #fff;
    background: rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.4);
    border-radius: 4px;
    padding: 6px 10px;
    margin: 0 0 12px;
    width: 100%;
    box-sizing: border-box;

    &:focus {
        outline: none;
        border-color: #e50914;
    }
`;

export const DescInput = styled.textarea`
    font-size: 15px;
    color: #fff;
    background: rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.4);
    border-radius: 4px;
    padding: 8px 10px;
    width: 100%;
    min-height: 90px;
    resize: vertical;
    box-sizing: border-box;
    font-family: inherit;
    line-height: 1.4;

    &:focus {
        outline: none;
        border-color: #e50914;
    }
`;

export const UploadButton = styled.label`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 16px;
    padding: 8px 16px;
    background-color: rgba(109, 109, 110, 0.7);
    color: #fff;
    font-size: 14px;
    font-weight: bold;
    border-radius: 4px;
    cursor: pointer;
    width: fit-content;

    &:hover {
        background-color: rgba(109, 109, 110, 0.5);
    }

    input {
        display: none;
    }
`;

export const UploadHint = styled.p`
    margin: 8px 0 0;
    font-size: 12px;
    color: ${({ ok }) => (ok ? '#46d369' : '#b3b3b3')};
`;

export const Maturity = styled.div`
    background-color: ${({ rating }) => (rating >= 15 ? '#f44336' : '#2f9600')};
    border-radius: 15px;
    width: 28px;
    line-height: 28px;
    text-align: center;
    color: white;
    font-weight: bold;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    margin-right: 10px;
    font-size: 12px;
`;