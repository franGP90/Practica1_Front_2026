import { useEffect, useState } from "react";
import type { CharacterType } from "../../types";
import { api } from "../../api/api";
import "./style.css";

type Props = {
    id?:number,
    character?: CharacterType,
}

export const CharacterCard = ({id, character}: Props) => {

    const [personaje, setPersonajito] = useState<CharacterType | null>(character ? character : null);


    useEffect(() => {
        !character && id && api.get(`/people/${id}`).then((e) => setPersonajito(e.data));
    }, [id]);

    return(
        <>
            {personaje ? <div className="mainContainer">
                <div className="characterDataContainer">
                    <h2>{personaje?.name}</h2>
                    <p>Gender: {personaje?.gender}</p>
                    <p>Birth Date: {personaje?.birth_year}</p>
                </div>
            </div> : <h1>Loading...</h1>}
        </>
    )
}