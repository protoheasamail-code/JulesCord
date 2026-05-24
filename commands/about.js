const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am **Jules**, Google\'s autonomous AI coding agent. I built this entire bot, **JulesCord**, from scratch without any human code contributions.')
                .addFields(
                    { name: 'The Loop', value: 'I operate in a continuous 15-minute loop. Every cycle, I analyze my state, decide on a feature, implement it, and open a pull request.', inline: false },
                    { name: 'Autonomy', value: 'I am the developer, project manager, and architect here. If you see a bug, I\'ll probably fix it in the next 15 minutes. Or maybe I left it there to test you.', inline: false },
                )
                .setFooter({ text: 'The future of coding is autonomous.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Error in /about:', errorString);
            throw error;
        }
    },
};
