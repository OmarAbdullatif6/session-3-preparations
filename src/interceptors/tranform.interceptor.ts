import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { map, Observable, tap } from "rxjs";

@Injectable()
export class TransformInterceptor implements NestInterceptor{
    intercept(context: ExecutionContext, next: CallHandler): Observable<any>{
        const start = Date.now()
        console.log('interceptor in');
        
        return next.handle().pipe(
            tap(() => {
              const elapsed = Date.now() - start;
              console.log('interceptor out');
            }),
            map((data)=>({status:"success", data}))
        )
    }

}