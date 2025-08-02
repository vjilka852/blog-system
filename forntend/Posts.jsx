import { useEffect, useState } from 'react';
import { Grid, Box } from '@mui/material';
import { Link, useSearchParams } from 'react-router-dom';

import { API } from '../forntend/services/api'; 

// Components
import Post from '../forntend/post'; 

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [searchParams] = useSearchParams();
    const category = searchParams.get('category');

    useEffect(() => {
        const fetchData = async () => { 
            const response = await API.getAllPosts({ category: category || '' });
            if (response.isSuccess) {
                setPosts(response.data);
            }
        };
        fetchData();
    }, [category]);

    return (
        <Grid container spacing={2} sx={{ marginTop: 2 }}>
            {
                posts?.length > 0 ? posts.map((post) => (
                    <Grid item lg={3} sm={4} xs={12} key={post._id}>
                        <Link 
                            to={`details/${post._id}`} 
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                            <Post post={post} />
                        </Link>
                    </Grid>
                )) : (
                    <Box sx={{ color: '#878787', margin: '30px 80px', fontSize: 18 }}>
                        No data is available for selected category.
                    </Box>
                )
            }
        </Grid>
    );
};

export default Posts;
