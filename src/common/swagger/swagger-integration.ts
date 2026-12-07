import { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function swaggerImplementation(app: INestApplication<any>) {
    const config = new DocumentBuilder()
    .setTitle('Queue')
    .setDescription(' API description')
    .setVersion('1.0')
    .addTag('docs')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);
    
} 
