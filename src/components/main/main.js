import React, {useEffect, useState} from 'react';
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import {Typography} from "@mui/material";
import {colors} from "../constants/constants";
import Category from "../category/category"
import {ApiServise} from "../apiservices/apiservice";
import Videos from "../videos/videos";


const Main = () => {
    const [selectCatergory, setSelectCategory] = useState('Carton')
    const [videos, setVideos] = useState([])
    const onSelect = category => setSelectCategory(category);

    useEffect(() => {
        ApiServise.fetching(`search?part=snippet&q=${selectCatergory}`).then(data => setVideos(data.items))
    }, [selectCatergory])


    return (
        <Stack>
            <Category onSelect={onSelect} selectCatergory={selectCatergory}/>
            <Box p={2} sx={{height: '90vh'}}>
                <Container maxWidth={'90%'}>
                    <Typography variant={'h4'} fontWeight={'bold'} mb={2}>
                        {selectCatergory} <span style={{color: colors.fontColor}}>videos</span>
                    </Typography>
                    <Videos videos={videos} />
                </Container>
            </Box>
        </Stack>
    );
}

export default Main;