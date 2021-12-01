import axios from 'axios';
import { GetStaticProps } from "next";
import Link from 'next/link';

function Home({ tests }: HomeProps): JSX.Element {

    return (
        <>
            <h2>Категории</h2>
            <ul>
                {
                    tests && tests.map(t => (

                        <div key={t.id}>
                            <p><Link href={`categories/${t.category}`}><a>Категория: {t.category}</a></Link></p>
                        </div>
                    ))
                }
            </ul>

        </>
    );
}

export default Home;

export const getStaticProps: GetStaticProps<HomeProps> = async () => {

    const tests: RecordsEntity[] = await axios.get<RecordsAll>('https://test-shkola-genetiki.genomed.ru/products/read.php', {})
        .then(response => {
            return response.data.records;
        });

    return {
        props: {
            tests
        }
    };

};


interface HomeProps extends Record<string, unknown> {
    tests: RecordsEntity[] // массив тестов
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

