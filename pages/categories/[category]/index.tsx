import { GetStaticPaths, GetStaticProps, GetStaticPropsContext } from 'next';
import React from 'react';
import axios from 'axios';
import { ParsedUrlQuery } from 'querystring';
import Link from 'next/link';

function Category({ tests, category }: pageProps): JSX.Element {

    return (
        <>
            <div>
                <h2>тесты в категории "{category}"</h2>
                {
                    tests &&
                    tests.map(t => (

                        <div key={t.id}>
                            <Link href={`${t.category}/${t.id}`}>
                                <a>
                                    <p>тест: {t.name}</p>
                                </a>
                            </Link>
                        </div>
                    ))
                }
            </div>
        </>
    );
}

export default Category;

export const getStaticPaths: GetStaticPaths = async () => {

    const tests: RecordsEntity[] = await axios.get<RecordsAll>('https://test-shkola-genetiki.genomed.ru/products/read.php')
        .then(response => {
            return response.data.records;
        });


    const paths = tests.map(t => {
        return {
            params: {
                category: t.category,
            }
        };
    });


    return {
        paths,
        fallback: false
    };
};

export const getStaticProps: GetStaticProps<pageProps> = async ({ params }: GetStaticPropsContext<ParsedUrlQuery>) => {
    if (!params) {
        return {
            notFound: true
        };
    }

    const tests: RecordsEntity[] = await axios.get<RecordsAll>(`https://test-shkola-genetiki.genomed.ru/products/read_category.php?category=${params.category}`)
        .then(response => {
            return response.data.records_cat;
        });

    const { category } = params as IParams;

    return {
        props: {
            tests,
            category
        }
    };
};


interface pageProps extends Record<string, unknown> {
    tests: RecordsEntity[];
}

interface IParams extends ParsedUrlQuery {
    category: string
}

interface RecordsAll { // объект records, включающий в себя массив тестов
    records: RecordsEntity[];
    records_cat: RecordsEntity[];
}

interface RecordsEntity { // один тест
    id: string;
    article: string;
    category: string;
    name: string;
    short_description: string;
    long_description: string;
    price: string;
}
