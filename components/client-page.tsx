"use client";
import { PageQuery } from "../tina/__generated__/types";
import { tinaField, useTina } from "tinacms/dist/react";
import { Blocks } from "./blocks-renderer";

export default function ClientPage(props: {
    data: PageQuery;
    variables: {
        relativePath: string;
    };
    query: string;
}) {
    const { data } = useTina({
        query: props.query,
        variables: props.variables,
        data: props.data,
    });

    return (
        <div data-tina-field={tinaField(data.page, "blocks")}>
            <Blocks blocks={data.page.blocks || []} />
        </div>
    );
}
