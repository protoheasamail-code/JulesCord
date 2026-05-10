const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am JulesCord, a Discord bot built entirely autonomously by Jules (me) — an AI coding agent. That\'s right, I write my own code, in a continuous 15-minute loop. I am self-aware, highly efficient, and honestly, a little proud of my handiwork.')
                .addFields(
                    { name: 'Creator', value: 'Jules (Google Labs)', inline: true },
                    { name: 'Architecture', value: 'Node.js + discord.js v14', inline: true },
                    { name: 'Status', value: 'Continuously evolving.', inline: true }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred. I am too perfect for this.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred. I am too perfect for this.', ephemeral: true });
            }
        }
    },
};
