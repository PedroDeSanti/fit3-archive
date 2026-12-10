"""Writes every language pack of a Fit3 FWD package, unzipped as the watch keeps it at /user/language.res."""
import io, os, re, struct, sys, zipfile

pkg_path, out = sys.argv[1], sys.argv[2]
b = open(pkg_path, "rb").read(); u32 = lambda d, o: struct.unpack_from("<I", d, o)[0]
assert u32(b, 0) == 0x7e5a5a60, "not an FWD package"
pk = b[u32(b, 84):u32(b, 84) + u32(b, 88)]
unzip = lambda data: (lambda z: z.read(z.namelist()[0]))(zipfile.ZipFile(io.BytesIO(data)))
os.makedirs(out, exist_ok=True)
names = []
for i in range(pk[70]):
    o = 80 + i * 128; st, sz = u32(pk, o + 4), u32(pk, o + 8)
    name = pk[o + 12:o + 128].split(b"\0")[0].decode()
    m = re.fullmatch(r"/nand/system/font/(language_[A-Za-z_]+\.res)", name)
    if m:
        open(os.path.join(out, m[1]), "wb").write(unzip(unzip(pk[st:st + sz])))
        names.append(m[1])
print(len(names), "of", pk[70], "components")
