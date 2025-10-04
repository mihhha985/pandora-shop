ALTER TABLE "Product" ADD COLUMN "alias" TEXT;

CREATE UNIQUE INDEX "Product_alias_key" ON "Product"("alias");
