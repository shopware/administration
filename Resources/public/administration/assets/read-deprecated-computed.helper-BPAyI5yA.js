function r(o,e,c){const t=e.$options.computed[c],n=typeof t=="function"?t:t.get;return Shopware.Feature.silence(o,()=>n.call(e,e))}export{r};
