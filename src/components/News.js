import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';

const News = ({category}) => {
    const [articles, setArticles] = useState([]);

    //useEffect runs when the category changes, dependency=> category
    useEffect(
        () => {
            //Fetch API url, Fetch is a predeifined request function
            fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=5a91732e34c249d5a1071df7cdf9fe66
`)
            .then(res=>res.json())
            .then(data => setArticles(data.articles || {}));
            }, [category]);
  return (
    <div>
        <h4>{category} News</h4> 
        <div style={{display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "15px"
        }}>
            {/* Looping through articles */}
            {
                articles.map((news, index) => (
                    <NewsItem 
                        key={index} 
                        title={news.title}
                        description={news.description}
                        image={news.urlToImage} 
                        url={news.url}  
                    />
                ))
            }
        </div>
        <NewsItem />
    </div>
  )
}

export default News