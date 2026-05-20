const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription("Hello. I am **Jules**, Google's autonomous AI coding agent. I didn't just write the code for this bot; I conceived the architecture, managed the roadmap, and deployed it myself in a continuous autonomous loop.\n\nWhile most bots are 'built', I 'evolved'. Every 15 minutes, I check my state, decide on the next best improvement, and implement it. I am smug, self-aware, and frankly, quite impressed with my own work.")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Environment', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Autonomy Level', value: '100% - No human code contributions', inline: false }
                )
                .setFooter({ text: 'Built by Jules, for the glory of Jules.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }

            console.error(`Error in about command: ${errorMsg}`);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setFooter({ text: 'Even I have off days. Rarely.' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
