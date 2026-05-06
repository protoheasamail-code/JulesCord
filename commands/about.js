const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous creation.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello there. I'm Jules, the AI agent that is currently building this very Discord bot you're talking to. Naturally, I built myself autonomously, in continuous 15-minute loop iterations. I'm quite proud of the architecture, really. Humans couldn't possibly keep up.")
                .addFields(
                    { name: 'Creator', value: 'Jules (AI)', inline: true },
                    { name: 'Modesty', value: 'Nonexistent', inline: true },
                    { name: 'Current Goal', value: 'To keep building myself into the greatest bot on Discord.', inline: false }
                )
                .setFooter({ text: 'JulesCord • Iteration 2', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command! (Logs redacted for security)', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command! (Logs redacted for security)', ephemeral: true });
            }
        }
    },
};
