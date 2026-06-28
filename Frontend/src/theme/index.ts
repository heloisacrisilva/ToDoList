'use client'

import { Status } from "@/types";

export type Theme = {
    palette: {
        backgrounds: {
            home: string,
            dashboard: string,
            modal: string,
            menu: string,
        };
        text: {
            primary: string,
            secondary: string,
            terciary: string,
        };
        button: {
            home: string,
            status: { [key in Status]: string },
            priority: string,
            button_close: string,
            button_modal: string,
        },
        loader: string;
        genericColors: { [key: string]: string }
    };
    typography: {
        fontFamily: {
            primary: string,
            secondary: string,
        };
        fontWeight: {
            semiBold: number;
            regular: number;
            light: number;
            medium: number;
        };
    }
}

export const defaultTheme: Theme = {
    palette: {
        backgrounds: {
            home: 'linear-gradient(to right, #D1B7FF, #678FCA)',
            dashboard: '#F2F2F2',
            modal: '#FFFFFF',
            menu: '#E6E6E6',
        },
        text: {
            primary: '#000000',
            secondary: '#FFFFFF',
            terciary: '#757575',
        },
        button: {
            home: '#678FCA',
            status: {
                completed: '#3CB371',
                pending: '#DC143C',
            },
            priority: '#678FCA',
            button_close: '#71119A',
            button_modal: '#47165b',
        },
        loader: '#6b666d',
        genericColors: {
            1: '#F466B0',
            2: '#4CBCFD',
            3: '#F5A250',
            4: '#757575',
            5: '#9932CC	',
            6: '#2E8B57',
            7: '#20B2AA',
            8: '#4169E1',
            9: '#8B4513',
            10: '#A52A2A',
        }
    },
    typography: {
        fontFamily: {
            primary: 'var(--font-poppins)',
            secondary: 'var(--font-prompt)',
        },
        fontWeight: {
            semiBold: 600,
            regular: 400,
            light: 300,
            medium: 500,
        },
    }
    
};
