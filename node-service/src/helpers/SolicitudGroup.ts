export class SolicitudGroup {
    private items: object[] = [];

    add(item: any)
    {
        this.items.push(item);
    }

    getTotal(): number {
        const total = this.items.reduce((count, item) => {
            if(item instanceof SolicitudGroup)
            {
                return count + item.getTotal();
            }
            return count + 1;

        }, 0);
        return total;
    }
}