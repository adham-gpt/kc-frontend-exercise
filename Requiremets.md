What should happen when a user hasn't selected a variant yet and taps the CTA?
How should unavailable variant pills be shown?
Should the component manage its own loading skeleton, or receive a loading prop?
How should a discount be visually presented? Is there a discount badge, strikethrough price, or percentage saved?
What if there are no variants at all (a simple product with a single option)?


1- We should use the selectVariant text to show a warning if a variant is not selected.
2- We should 
- Use the label coming in outOfStock and show 
- We should show a label on the image of the prodct with the different statuses of 

    addToCart: "أضف إلى السلة",
    outOfStock: "غير متوفر",
    inStock: "متوفر",
    soldOut: "نفد المخزون",
3- The component will receive a Loader component that we use to show the loading state with a custom UI based on UI / UX pref

4- We will use a strikethrough price for the original price and use a negative feel oriented color and an after discount price with a Bolder and positive feel oriented color

5- No pref (do what makse more sense in this case)a