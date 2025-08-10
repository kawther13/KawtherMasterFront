import { HttpInterceptorFn } from '@angular/common/http';

 

export const tokenInterceptorFn: HttpInterceptorFn = (req, next) => {

  const jwtToken = localStorage.getItem('jwt');

 

  console.log('🔐 Interception d\'une requête HTTP...');

  console.log('➡️ URL:', req.url);

  console.log('🔍 Méthode:', req.method);

  console.log('🧪 Token trouvé ?', jwtToken ? '✅ OUI' : '❌ NON');

 

  if (jwtToken) {

    const cloned = req.clone({

      setHeaders: {

        Authorization: `Bearer ${jwtToken}`

      }

    });

    return next(cloned);

  }

 

  console.warn('⚠️ Aucun token trouvé, requête envoyée sans modification.');

  return next(req);

};