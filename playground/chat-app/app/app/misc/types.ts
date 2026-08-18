import React from "react";
import { HTMLMotionProps } from "framer-motion"
export type page = string

export type IMenu = {
    title: string,
    sheet?: StyleSheetNode
}

export type PostDirection = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
export interface IError {
    message: string

}
export interface IWrite {
    text: string
    underline?: boolean
    bold?: boolean
    uppercase?: boolean
    isTitle?: boolean
    prefix?: string
    breakText?: boolean
    breakTextDirection?: 'inline' | 'block'
    breakIndex?: number
    textAlign?: 'left' | 'right' | 'center'
    styles?: StyleSheetNode
}

export type motionDefaultProps<T extends HTMLElement> = HTMLMotionProps<any> & React.HTMLAttributes<T>

export type defaultProps<T extends HTMLElement> = React.HTMLAttributes<T>

export interface IContent {
    title: string
    desc: string[]
}

export interface StyleSheetNode {
    blurEffect?: boolean
    gap?: number
    imgTheme?: string
    btnWidth?: number
    btnHeight?: number
    width?: number
    height?: number
    fontFamily?: string
    direction?: "top" | "bottom" | "left" | "right"
    hoverTheme?: string
    tapTheme?: string
    miscWidth?: number
    padding?: number
    miscHeight?: number
    lineHeight?: number
    borderRadius?: number
    autoHeight?: boolean
    autoWidth?: boolean
    frameSize?: number
    size?: number // this can be use for the button size 
    imgSize?: number
    imgWidth?: number
    imgheight?: number

    // typography
    titleFontSize?: number
    subTitleFontSize?: number
    labelFontSize?: number
    textColor?: string
    btnTheme?: string
    // end
    btnFontSize?: number

    scrollBarColor?: string
    theme?: string
    themeBg?: string // used for another backdiv
    blurCap?: string
    btnTextColor?: string
    textFrameTheme?: string
    triColor?: { right: string, left: string, mid: string }
    boxShadowColor?: string
    activeTextColor?: string
    inactiveTextColor?: string
    activeColor?: string
    inactiveColor?: string
    borderColor?: string
    borderWidth?: number
    filterDirection?: filter_direction
}
export type filter_direction = "center" | "leftToRight" | "rightToLeft" | "topToBottom" | "bottomToTop" | "radial"

export interface IInvite {
    title: string
    desc: string
}

// for overlay
export const $glassEffect: { color: string } = {
    color: "rgba(130, 163, 242, 0.3)"
}


export interface effect {
    blur?: number,
    color?: string
    saturation?: number
}

export const $delay = 1200
export const $defaultBorderWidth = 4
export const $defaultBlurCap = '10px'
export const $defaultBlurCapRectangle = '20px'
export const $defaultBorderRadius = 15
export const $defaultDescTitle = 30
export const $defaultDescDesc = 25
export const $squareBorderRadius = 10

export const $idKey = "session-login-id"
export const $defaultIDLen = 5
