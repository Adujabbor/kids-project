import React, {useEffect, useState} from 'react';
import {useParams} from "react-router";
import {ApiServise} from "../apiservices/apiservice";
import {Box, Container, Typography} from "@mui/material";
import {colors} from "../constants/constants";
import Videos from "../videos/videos";

function Search() {
    const [videos, setVideos] = useState([]);
    const {id} = useParams();

    useEffect(() => {
        ApiServise.fetching(`search?part=snippet&q=${id}`).then(data => setVideos(data.items))
    }, [id])

    return (
        <Box p={2} mt={'50px'} sx={{height: '120vh'}}>
            <Container maxWidth={'90%'}>
                <Typography variant={'h4'} sx={{fontWeight: 'bold'}}>
                    Search for results <span style={{color: colors.fontColor}}>{id}</span> videos
                </Typography>
                <Videos videos={videos}/>
            </Container>
        </Box>
    );
}

export default Search;