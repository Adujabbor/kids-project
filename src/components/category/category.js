import React from 'react';
import Stack from "@mui/material/Stack";
import {category, colors} from "../constants/constants";

function Category({onSelect, selectCatergory}) {
    return (
        <Stack direction={'row'} style={{overflowX: 'scroll', marginLeft: '50px'}}>
            {category.map(item =>
                <button
                    type='button' className='category-btn' key={item.name}
                    style={{
                        backgroundColor: selectCatergory === item.name ? colors.fontColor : 'white',
                        color: selectCatergory === item.name ? 'white' : colors.fontColor
                    }}
                    onClick={() => onSelect(item.name)}

                >
                    <span>{item.icon}</span>
                    <span style={{marginLeft: '10px'}}>{item.name}</span>
                </button>
            )}
        </Stack>
    );
}

export default Category;