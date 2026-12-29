CREATE POLICY "People can read their own world photos" ON storage.objects FOR SELECT TO authenticated USING (
  bucket_id = 'world-photos' AND (storage.foldername(name))[1] = (select auth.uid())::text
);
CREATE POLICY "People can upload their own world photos" ON storage.objects FOR INSERT TO authenticated WITH CHECK (
  bucket_id = 'world-photos' AND (storage.foldername(name))[1] = (select auth.uid())::text
);
CREATE POLICY "People can update their own world photos" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'world-photos' AND (storage.foldername(name))[1] = (select auth.uid())::text)
  WITH CHECK (bucket_id = 'world-photos' AND (storage.foldername(name))[1] = (select auth.uid())::text);
CREATE POLICY "People can delete their own world photos" ON storage.objects FOR DELETE TO authenticated USING (
  bucket_id = 'world-photos' AND (storage.foldername(name))[1] = (select auth.uid())::text
);