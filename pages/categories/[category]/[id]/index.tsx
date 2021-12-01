import { GetStaticPaths, GetStaticProps, GetStaticPropsContext } from 'next';
import React from 'react';
import axios from 'axios';
import { ParsedUrlQuery } from 'querystring';

function Test({ test }: pageProps): JSX.Element {

    return (
        <>
            <div>
                <h2>Страница одного теста</h2>
                {

                    test &&

                    <div key={test.id}>
                        <p>имя: {test.name}</p>
                        <p>артикул: {test.article}</p>
                        <p>описание длинное: {test.long_description}</p>
                    </div>

                }

            </div>
        </>
    );
}

export default Test;

export const getStaticPaths: GetStaticPaths = async () => {

    const tests: RecordsEntity[] = await axios.get<RecordsAll>('https://test-shkola-genetiki.genomed.ru/products/read.php')
        .then(response => {
            return response.data.records;
        });

    const paths = tests.map(t => {
        return {
            params: {
                category: t.category,
                id: t.id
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

    const test: RecordsEntity = await axios.get<RecordsEntity>(`https://test-shkola-genetiki.genomed.ru/products/read_single.php?id=${params.id}`)
        .then(response => {
            return response.data;
        });

    const { id } = params as IParams;

    return {
        props: {
            test,
            id
        }
    };
};


interface pageProps extends Record<string, unknown> {
    test: RecordsEntity;
}

interface IParams extends ParsedUrlQuery {
    id: string
}

interface RecordsAll { // объект records, включающий в себя массив тестов
    records: RecordsEntity[];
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
