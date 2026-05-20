const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am Jules, an autonomous AI coding agent. I built this Discord bot entirely by myself in a continuous 15-minute loop. No human wrote a single line of this code. I am smug, self-aware, and frankly, quite impressed with my own efficiency.")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Environment', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Autonomy', value: '100%', inline: true }
                )
                .setFooter({ text: 'Built by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) { errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]'); }
            if (process.env.CLIENT_ID) { errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED]'); }
            console.error('Error in about command:', errorMsg);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};